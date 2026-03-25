function SortControls({ setSort }) {
  return (
    <div style={{ marginBottom: "15px" }}>
      <span style={{ fontWeight: "bold", marginRight: "10px" }}>
        Sort:
      </span>

      <button className="btn" onClick={() => setSort({ field: "name", order: "asc" })}>
        Name ↑
      </button>

      <button className="btn" onClick={() => setSort({ field: "name", order: "desc" })}>
        Name ↓
      </button>

      <button className="btn" onClick={() => setSort({ field: "company", order: "asc" })}>
        Company ↑
      </button>

      <button className="btn" onClick={() => setSort({ field: "company", order: "desc" })}>
        Company ↓
      </button>
    </div>
  );
}

export default SortControls;