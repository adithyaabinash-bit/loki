import React, { useEffect, useRef, useState } from 'react';
import { useBotSocket } from './hooks/useBotSocket.js';
import StatusPanel from './components/StatusPanel.jsx';
import InventoryGUI from './components/InventoryGUI.jsx';
import ChestGUI from './components/ChestGUI.jsx';
import ControlsPanel from './components/ControlsPanel.jsx';
import LLMPanel from './components/LLMPanel.jsx';
import WorldViewer from './viewer/WorldViewer.jsx';

export default function App() {
  const { state, wsConnected, sendCommand } = useBotSocket();
  const botConnected = Boolean(state?.snapshot?.connected);

  const [host, setHost] = useState('localhost');
  const [port, setPort] = useState('25565');
  const [version, setVersion] = useState('26.1');
  const [username, setUsername] = useState('AegisBot');
  const [auth, setAuth] = useState('offline');
  const [connectError, setConnectError] = useState('');
  const [initialized, setInitialized] = useState(false);
  const userEditedRef = useRef(false);

  useEffect(() => {
    if (!initialized && !userEditedRef.current && state?.server) {
      setHost(state.server.host || 'localhost');
      setPort(String(state.server.port || 25565));
      setVersion(String(state.server.version || '26.1'));
      setUsername(state.server.username || 'AegisBot');
      setAuth(state.server.auth || 'offline');
      setInitialized(true);
    }
  }, [state?.server, initialized]);

  const handleConnect = async (e) => {
    e.preventDefault();
    setConnectError('');
    try {
      const res = await fetch('/api/connect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          host: host.trim(),
          port: Number(port) || 25565,
          version: version.trim() || 'auto',
          username: username.trim() || 'AegisBot',
          auth
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setConnectError(data?.error || 'Failed to connect');
      } else if (data.server) {
        setHost(data.server.host || host.trim());
        setPort(String(data.server.port || 25565));
      }
    } catch (err) {
      setConnectError(err.message || 'Network error');
    }
  };

  const handleDisconnect = async () => {
    await fetch('/api/disconnect', { method: 'POST' });
  };

  const toggleLLM = async () => {
    await fetch('/api/llm/toggle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: !state?.llmMode })
    });
  };

  return (
    <div className="app-shell">
      <header className="topbar" style={{ flexWrap: 'wrap' }}>
        <div className="brand">
          <span>AegisBot</span>
          <span className={`badge ${botConnected ? 'online' : 'offline'}`}>
            {botConnected ? 'MC Connected' : 'MC Disconnected'}
          </span>
          <span className={`badge ${wsConnected ? 'online' : 'offline'}`}>
            {wsConnected ? 'WS Live' : 'WS Offline'}
          </span>
        </div>

        <form onSubmit={handleConnect} style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <input
            type="text"
            value={host}
            onChange={(e) => { userEditedRef.current = true; setHost(e.target.value); }}
            placeholder="Server IP / Host"
            style={{ width: 150, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 8px' }}
          />
          <input
            type="number"
            value={port}
            onChange={(e) => { userEditedRef.current = true; setPort(e.target.value); }}
            placeholder="Port"
            style={{ width: 70, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 8px' }}
          />
          <input
            type="text"
            value={version}
            onChange={(e) => { userEditedRef.current = true; setVersion(e.target.value); }}
            placeholder="Ver (26.1 / auto)"
            style={{ width: 85, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 8px' }}
          />
          <input
            type="text"
            value={username}
            onChange={(e) => { userEditedRef.current = true; setUsername(e.target.value); }}
            placeholder="Username"
            style={{ width: 95, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 8px' }}
          />
          <select
            value={auth}
            onChange={(e) => { userEditedRef.current = true; setAuth(e.target.value); }}
            style={{ background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 6px' }}
          >
            <option value="offline">Offline</option>
            <option value="microsoft">Microsoft</option>
          </select>
          <button className="btn primary" type="submit">Connect</button>
          <button className="btn" type="button" onClick={handleDisconnect}>Disconnect</button>
          {connectError && <span className="badge offline">{connectError}</span>}
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {state?.llmAutoFallbackAlert && (
            <span className="badge offline">LLM unreachable — auto-switched to Built-in AI</span>
          )}
          <button className={`btn ${state?.llmMode ? 'primary' : ''}`} onClick={toggleLLM}>
            {state?.llmMode ? 'Mode: Local LLM (Switch to Built-in)' : 'Mode: Built-in AI (Switch to Local LLM)'}
          </button>
        </div>
      </header>

      <main className="grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <WorldViewer state={state} />
          <InventoryGUI snapshot={state?.snapshot} />
          <ChestGUI chests={state?.chests || []} sendCommand={sendCommand} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <StatusPanel state={state} />
          <LLMPanel state={state} />
        </div>
        <ControlsPanel sendCommand={sendCommand} />
      </main>
    </div>
  );
}
