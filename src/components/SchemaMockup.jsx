// Decorative illustration: an entity-relationship diagram of a small database.
const tables = [
  { name: "customers", x: 0, y: 0, cols: [["id", "PK"], ["name", ""], ["email", ""], ["created_at", ""]] },
  { name: "orders", x: 1, y: 0.55, cols: [["id", "PK"], ["customer_id", "FK"], ["total", ""], ["status", ""]] },
  { name: "products", x: 0, y: 1.25, cols: [["id", "PK"], ["sku", ""], ["price", ""], ["stock", ""]] },
];

function SchemaMockup() {
  return (
    <div className="schema" aria-hidden="true">
      <svg className="schema-lines" viewBox="0 0 400 340" preserveAspectRatio="none">
        <path d="M170 60 C 230 60, 200 150, 240 150" />
        <path d="M170 280 C 230 280, 200 190, 240 190" />
      </svg>
      {tables.map((t) => (
        <div
          key={t.name}
          className="schema-table"
          style={{ left: `${t.x * 52}%`, top: `${t.y * 40}%` }}
        >
          <div className="schema-title">{t.name}</div>
          {t.cols.map(([c, k]) => (
            <div className="schema-col" key={c}>
              <span>{c}</span>
              {k && <em className={k === "PK" ? "pk" : "fk"}>{k}</em>}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default SchemaMockup;
