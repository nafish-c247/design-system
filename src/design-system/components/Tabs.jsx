"use client";

import { useState } from "react";

export function Tabs({ items = [] }) {
  const [active, setActive] = useState(items[0]?.id);
  const current = items.find((item) => item.id === active);
  return (
    <div>
      <div className="ds-tabs mb-3">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`ds-tab ${active === item.id ? "ds-tab-active" : ""}`.trim()}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="text-sm text-muted">{current?.content}</div>
    </div>
  );
}

