import React, { useState } from 'react';

export default function ControlsPanel({ sendCommand }) {
  const [chatText, setChatText] = useState('');
  const [followName, setFollowName] = useState('');

  const handleChat = (e) => {
    e.preventDefault();
    if (!chatText.trim()) return;
    sendCommand({ type: 'chat', text: chatText.trim() });
    setChatText('');
  };

  return (
    <div className="panel" style={{ gridColumn: '1 / -1', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          <button className="btn danger" onClick={() => sendCommand({ type: 'emergency_stop' })}>
            EMERGENCY STOP
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'collect_resource', params: { resource: 'oak_log', count: 16 }, reason: 'Collect 16 oak logs' })}
          >
            Collect 16 Oak Logs
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'mine_ore', params: { ore: 'iron_ore', count: 10 }, reason: 'Mine 10 iron ore' })}
          >
            Mine 10 Iron
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'collect_resource', params: { resource: 'sand', count: 16 }, reason: 'Gather 16 sand' })}
          >
            Gather Sand
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'go_home', reason: 'Return to home base' })}
          >
            Go Home
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'fish', params: { count: 5 }, reason: 'Fish 5 items' })}
          >
            Fish
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'build_blueprint', params: { blueprint: 'shelter' }, reason: 'Build shelter blueprint' })}
          >
            Build Shelter
          </button>
          <div style={{ display: 'flex', gap: 4 }}>
            <input
              type="text"
              value={followName}
              onChange={(e) => setFollowName(e.target.value)}
              placeholder="Player..."
              style={{ width: 90, background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '5px 8px' }}
            />
            <button
              className="btn"
              onClick={() => followName.trim() && sendCommand({ type: 'task', taskType: 'follow_player', params: { username: followName.trim() }, reason: `Follow ${followName.trim()}` })}
            >
              Follow
            </button>
          </div>
        </div>

        <form onSubmit={handleChat} style={{ display: 'flex', gap: 6, flex: 1, maxWidth: 420 }}>
          <input
            type="text"
            value={chatText}
            onChange={(e) => setChatText(e.target.value)}
            placeholder="Send chat message as bot..."
            style={{
              flex: 1,
              background: '#0f1117',
              border: '1px solid #262b38',
              color: '#e5e7eb',
              borderRadius: 6,
              padding: '6px 10px'
            }}
          />
          <button className="btn primary" type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
