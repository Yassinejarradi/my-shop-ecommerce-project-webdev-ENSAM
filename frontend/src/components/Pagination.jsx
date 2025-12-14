// frontend/src/components/Pagination.jsx
import React from "react";

export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center space-x-2 justify-center mt-6">
      <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="px-3 py-1 border rounded">Prev</button>
      <div>Page {page} / {totalPages}</div>
      <button disabled={page >= totalPages} onClick={() => setPage(page + 1)} className="px-3 py-1 border rounded">Next</button>
    </div>
  );
}
