export default function FilterBar({ filter, setFilter,clearAll }) {
  return (
    <div className="filters">
      {["all", "active", "completed"].map(f => (
        <button
          key={f}
          className={filter === f ? "active" : ""}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}

      <button className="clear-btn" onClick={clearAll}>
        clearall
      </button>


    </div>
  );
}