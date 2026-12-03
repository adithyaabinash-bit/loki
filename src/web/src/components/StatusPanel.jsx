import React from 'react';

function renderIcons(value, max, fullIcon, halfIcon, emptyIcon) {
  const icons = [];
  for (let i = 0; i < max / 2; i++) {
    const threshold = (i + 1) * 2;
    if (value >= threshold) icons.push(fullIcon);
    else if (value >= threshold - 1) icons.push(halfIcon);
    else icons.push(emptyIcon);
  }
  return icons.join('');
}

export default function StatusPanel({ state }) {
  const snap = state?.snapshot || {};
  const brain = state?.brain || {};
  const pos = snap.position || { x: 0, y: 0, z: 0 };
  const xp = snap.xp || { level: 0, progress: 0 };

  const hearts = renderIcons(Math.round(snap.health ?? 0), 20, '❤️', '💔', '🖤');
  const hunger = renderIcons(Math.round(snap.food ?? 0), 20, '🍗', '🍖', '🦴');

  return (
    <div className="panel" style={{ gap: '10px' }}>
      <h3>Bot Status &amp; Brain</h3>

      <div className="mc-bars">
        <div className="mc-bar-row">
          <span style={{ width: 64, color: '#9ca3af' }}>Health:</span>
          <span style={{ letterSpacing: 1 }}>{hearts}</span>
          <span style={{ marginLeft: 'auto', color: '#f87171' }}>{(snap.health ?? 0).toFixed(1)}/20</span>
        </div>
        <div className="mc-bar-row">
          <span style={{ width: 64, color: '#9ca3af' }}>Hunger:</span>
          <span style={{ letterSpacing: 1 }}>{hunger}</span>
          <span style={{ marginLeft: 'auto', color: '#fbbf24' }}>{snap.food ?? 0}/20</span>
        </div>
        <div className="mc-bar-row">
          <span style={{ width: 64, color: '#9ca3af' }}>XP Lvl {xp.level}:</span>
          <div className="mc-xp-track">
            <div className="mc-xp-fill" style={{ width: `${Math.round((xp.progress || 0) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, fontSize: 12, background: '#11141c', padding: 8, borderRadius: 6 }}>
        <div><span style={{ color: '#9ca3af' }}>Pos:</span> {pos.x}, {pos.y}, {pos.z}</div>
        <div><span style={{ color: '#9ca3af' }}>Dim:</span> {snap.dimension || 'overworld'}</div>
        <div><span style={{ color: '#9ca3af' }}>Time:</span> {snap.timeOfDay ?? 0} {snap.isNight ? '(Night)' : '(Day)'}</div>
      </div>

      <div style={{ background: '#11141c', padding: 8, borderRadius: 6 }}>
        <div style={{ marginBottom: 4 }}>
          <strong style={{ color: '#4ade80' }}>Current Goal:</strong>{' '}
          {brain.activeTask ? `${brain.activeTask.type} (p=${brain.activeTask.priority})` : 'Idle'}
        </div>
        <div style={{ color: '#93c5fd', fontSize: 12, marginBottom: 6 }}>
          <strong>Reasoning:</strong> {brain.currentReason || '—'}
        </div>
        <div style={{ fontSize: 11, color: '#9ca3af' }}>
          <strong>Queue ({brain.queue?.length || 0}):</strong>{' '}
          {brain.queue?.length
            ? brain.queue.map((t) => `${t.type}[${t.status}]`).join(' → ')
            : 'empty'}
        </div>
      </div>

      <h3 style={{ marginTop: 4, marginBottom: 0 }}>Live Log</h3>
      <div className="log-box">
        {(state?.logs || []).map((entry, idx) => (
          <div key={idx} className={`log-line ${entry.level || 'info'}`}>
            <span style={{ color: '#6b7280' }}>
              [{new Date(entry.timestamp).toLocaleTimeString()}]
            </span>{' '}
            {entry.message}
          </div>
        ))}
      </div>
    </div>
  );
}
