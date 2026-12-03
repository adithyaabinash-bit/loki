import React from 'react';

function Slot({ item, placeholder }) {
  const title = item
    ? `${item.displayName || item.name} x${item.count}${
        item.maxDurability ? ` (${item.maxDurability - (item.durabilityUsed || 0)}/${item.maxDurability})` : ''
      }`
    : placeholder || 'Empty';

  const durPct =
    item?.maxDurability > 0
      ? Math.max(0, Math.min(100, ((item.maxDurability - (item.durabilityUsed || 0)) / item.maxDurability) * 100))
      : null;

  return (
    <div className="mc-slot" title={title}>
      {item ? (
        <>
          <span className="mc-slot-label">{item.name.replace(/_/g, ' ')}</span>
          {item.count > 1 && <span className="mc-count">{item.count}</span>}
          {durPct !== null && (
            <div className="mc-durability">
              <div
                className="mc-durability-fill"
                style={{
                  width: `${durPct}%`,
                  background: durPct > 50 ? '#22c55e' : durPct > 20 ? '#eab308' : '#ef4444'
                }}
              />
            </div>
          )}
        </>
      ) : (
        <span style={{ opacity: 0.35, fontSize: 9 }}>{placeholder || ''}</span>
      )}
    </div>
  );
}

export default function InventoryGUI({ snapshot }) {
  const items = snapshot?.inventory || [];
  const eq = snapshot?.equipment || {};
  const bySlot = new Map(items.map((i) => [i.slot, i]));

  // Mineflayer player inventory: 9-35 main, 36-44 hotbar
  const mainSlots = Array.from({ length: 27 }, (_, i) => bySlot.get(9 + i) || null);
  const hotbarSlots = Array.from({ length: 9 }, (_, i) => bySlot.get(36 + i) || null);

  return (
    <div className="panel">
      <h3>Inventory (Minecraft GUI)</h3>
      <div className="mc-inv">
        <div className="mc-inv-top">
          <div style={{ display: 'flex', gap: 2 }}>
            <Slot item={eq.head} placeholder="Helm" />
            <Slot item={eq.torso} placeholder="Chest" />
            <Slot item={eq.legs} placeholder="Legs" />
            <Slot item={eq.feet} placeholder="Boots" />
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 11, fontWeight: 600 }}>Offhand:</span>
            <Slot item={eq.offhand} placeholder="Off" />
          </div>
        </div>

        <div className="mc-grid-9" style={{ marginBottom: 8 }}>
          {mainSlots.map((item, idx) => (
            <Slot key={9 + idx} item={item} />
          ))}
        </div>

        <div className="mc-grid-9">
          {hotbarSlots.map((item, idx) => (
            <Slot key={36 + idx} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
