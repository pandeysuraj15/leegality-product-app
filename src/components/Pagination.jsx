export default function Pagination({ page, setPage, total }) {
  const pages = Math.ceil(total / 8);

  return (
    <div className="pagination">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>
        ← Previous
      </button>

      {Array.from({ length: pages }, (_, i) => (
        <button
          key={i}
          className={page === i + 1 ? "active" : ""}
          onClick={() => setPage(i + 1)}
        >
          {i + 1}
        </button>
      ))}

      <button disabled={page === pages} onClick={() => setPage(page + 1)}>
        Next →
      </button>
    </div>
  );
}
