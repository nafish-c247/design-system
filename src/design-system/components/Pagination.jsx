"use client";

import { Button } from "./Button";

export function Pagination({ page, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="d-flex align-center gap-2">
      <Button variant="outline" onClick={() => onChange(Math.max(1, page - 1))} disabled={page === 1}>
        Prev
      </Button>
      {pages.map((p) => (
        <Button key={p} variant={p === page ? "primary" : "outline"} onClick={() => onChange(p)}>
          {p}
        </Button>
      ))}
      <Button variant="outline" onClick={() => onChange(Math.min(totalPages, page + 1))} disabled={page === totalPages}>
        Next
      </Button>
    </div>
  );
}

