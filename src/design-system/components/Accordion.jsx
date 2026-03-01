"use client";

import { useState } from "react";

export function Accordion({ items = [] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="d-grid gap-2">
      {items.map((item, index) => (
        <section key={item.title} className="ds-accordion-item">
          <button className="ds-accordion-trigger" onClick={() => setActive(active === index ? -1 : index)}>
            {item.title}
          </button>
          {active === index ? <div className="ds-accordion-content">{item.content}</div> : null}
        </section>
      ))}
    </div>
  );
}

