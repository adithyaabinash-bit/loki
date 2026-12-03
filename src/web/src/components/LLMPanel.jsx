import React, { useEffect, useRef, useState } from 'react';

export default function LLMPanel({ state }) {
  const llm = state?.llm || {};
  const cfg = state?.llmConfig || {};
  const [baseUrl, setBaseUrl] = useState(cfg.baseUrl || 'http://localhost:11434/v1');
  const [model, setModel] = useState(cfg.model || 'qwen3:4b');
  const [temperature, setTemperature] = useState(cfg.temperature ?? 0.6);
  const [nlPrompt, setNlPrompt] = useState('');
  const [initialized, setInitialized] = useState(false);
  const editedRef = useRef(false);

  useEffect(() => {
    if (!initialized && !editedRef.current && state?.llmConfig) {
      setBaseUrl(state.llmConfig.baseUrl || 'http://localhost:11434/v1');
      setModel(state.llmConfig.model || 'qwen3:4b');
      setTemperature(state.llmConfig.temperature ?? 0.6);
      setInitialized(true);
    }
  }, [state?.llmConfig, initialized]);

  const saveSettings = async (e) => {
    e.preventDefault();
    await fetch('/api/llm/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ baseUrl, model, temperature: Number(temperature) })
    });
  };

  const sendNL = async (e) => {
    e.preventDefault();
    if (!nlPrompt.trim()) return;
    await fetch('/api/nl-command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: nlPrompt.trim() })
    });
    setNlPrompt('');
  };

  return (
    <div className="panel" style={{ gap: 8 }}>
      <h3>Local LLM Strategist (Qwen3 4B)</h3>

      <form onSubmit={sendNL} style={{ display: 'flex', gap: 6 }}>
        <input
          type="text"
          value={nlPrompt}
          onChange={(e) => setNlPrompt(e.target.value)}
          placeholder='Natural language command (e.g. "get me 10 iron and smelt it")...'
          style={{ flex: 1, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '5px 8px' }}
        />
        <button className="btn primary" type="submit">Plan</button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, background: '#11141c', padding: 8, borderRadius: 6, fontSize: 12 }}>
        <div><span style={{ color: '#9ca3af' }}>Intent:</span> {llm.lastIntent || '—'}</div>
        <div><span style={{ color: '#9ca3af' }}>Latency:</span> {llm.lastLatencyMs ? `${llm.lastLatencyMs}ms` : '—'}</div>
        <div><span style={{ color: '#9ca3af' }}>Tokens:</span> {llm.lastTokens || 0}</div>
      </div>

      <div style={{ background: '#11141c', padding: 8, borderRadius: 6, fontSize: 12 }}>
        <strong>Thought:</strong> {llm.lastThought || 'No LLM thoughts yet'}
      </div>

      {llm.lastInvalidResponse && (
        <div style={{ background: '#2a1215', border: '1px solid #7f1d1d', padding: 6, borderRadius: 6, fontSize: 11, color: '#fca5a5' }}>
          <strong>Last Invalid Response:</strong> {llm.lastInvalidResponse}
        </div>
      )}

      <form onSubmit={saveSettings} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center', fontSize: 11 }}>
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => { editedRef.current = true; setBaseUrl(e.target.value); }}
          placeholder="Base URL"
          style={{ flex: 2, minWidth: 150, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 6px' }}
        />
        <input
          type="text"
          value={model}
          onChange={(e) => { editedRef.current = true; setModel(e.target.value); }}
          placeholder="Model"
          style={{ flex: 1, minWidth: 100, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 6px' }}
        />
        <input
          type="number"
          step="0.05"
          min="0"
          max="2"
          value={temperature}
          onChange={(e) => { editedRef.current = true; setTemperature(e.target.value); }}
          style={{ width: 60, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '4px 6px' }}
        />
        <button className="btn" type="submit">Save LLM</button>
      </form>
    </div>
  );
}
