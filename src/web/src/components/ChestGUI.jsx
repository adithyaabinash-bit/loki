import React, { useState } from 'react';

const CATEGORIES = ['misc', 'ores', 'tools', 'blocks', 'food', 'redstone'];

export default function ChestGUI({ chests = [], sendCommand }) {
  const [query, setQuery] = useState('');
  const [selectedKey, setSelectedKey] = useState(null);

  const keyOf = (c) => `${c.pos.x},${c.pos.y},${c.pos.z}`;
  const selectedChest = chests.find((c) => keyOf(c) === selectedKey) || chests[0] || null;

  const searchMatches = query.trim()
    ? chests.flatMap((c) =>
        (c.items || [])
          .filter((i) => i.name.toLowerCase().includes(query.toLowerCase()))
          .map((i) => ({ chest: c, item: i }))
      )
    : [];

  const assignCategory = async (posKey, category) => {
    await fetch('/api/chests/assign', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ posKey, category })
    });
  };

  return (
    <div className="panel" style={{ gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h3 style={{ margin: 0 }}>Chests &amp; Sorter ({chests.length})</h3>
        <div style={{ display: 'flex', gap: 6 }}>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'scan_chests', reason: 'Scan nearby chests' })}
          >
            Scan
          </button>
          <button
            className="btn"
            onClick={() => sendCommand({ type: 'task', taskType: 'sort_chests', reason: 'Sort chests' })}
          >
            Sort Chests
          </button>
        </div>
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search chests (e.g. 'iron', 'oak')..."
        style={{ background: '#0f1117', border: '1px solid #262b38', color: '#e5e7eb', borderRadius: 6, padding: '5px 8px' }}
      />

      {query.trim() && (
        <div style={{ fontSize: 11, background: '#11141c', padding: 6, borderRadius: 6 }}>
          {searchMatches.length === 0 ? (
            <span style={{ color: '#9ca3af' }}>No items matching "{query}"</span>
          ) : (
            searchMatches.map((m, i) => (
              <div key={i}>
                <strong>{m.item.name}</strong> x{m.item.count} @ ({m.chest.pos.x}, {m.chest.pos.y}, {m.chest.pos.z}) [{m.chest.category || 'misc'}]
              </div>
            ))
          )}
        </div>
      )}

      {chests.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {chests.map((c) => {
            const k = keyOf(c);
            const active = selectedChest && keyOf(selectedChest) === k;
            return (
              <button
                key={k}
                className={`btn ${active ? 'primary' : ''}`}
                onClick={() => setSelectedKey(k)}
              >
                {c.type} ({c.pos.x},{c.pos.y},{c.pos.z}) [{c.category || 'misc'}]
              </button>
            );
          })}
        </div>
      )}

      {selectedChest && (
        <div className="mc-inv">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontWeight: 700, fontSize: 11 }}>
              {selectedChest.type} @ {keyOf(selectedChest)}
            </span>
            <select
              value={selectedChest.category || 'misc'}
              onChange={(e) => assignCategory(keyOf(selectedChest), e.target.value)}
              style={{ fontSize: 11 }}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="mc-grid-9">
            {Array.from({ length: selectedChest.slotsCount || 27 }, (_, idx) => {
              const item = (selectedChest.items || []).find((i) => i.slot === idx);
              return (
                <div key={idx} className="mc-slot" title={item ? `${item.displayName || item.name} x${item.count}` : 'Empty'}>
                  {item && (
                    <>
                      <span className="mc-slot-label">{item.name.replace(/_/g, ' ')}</span>
                      {item.count > 1 && <span className="mc-count">{item.count}</span>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
