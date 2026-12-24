// Decorative illustration: a code editor and a terminal showing passing tests.
// Each line is a list of [tokenClass, text] pairs for simple syntax colouring.
const code = [
  [["c", "// orders.service.ts"]],
  [["k", "export async function "], ["f", "createOrder"], ["p", "(input: "], ["t", "OrderInput"], ["p", ") {"]],
  [["p", "  "], ["k", "const "], ["v", "data"], ["p", " = orderSchema."], ["f", "parse"], ["p", "(input);"]],
  [["p", ""]],
  [["p", "  "], ["k", "return "], ["p", "db."], ["f", "transaction"], ["p", "("], ["k", "async "], ["p", "(tx) => {"]],
  [["p", "    "], ["k", "const "], ["v", "order"], ["p", " = "], ["k", "await "], ["p", "tx.orders."], ["f", "insert"], ["p", "(data);"]],
  [["p", "    "], ["k", "await "], ["p", "tx.inventory."], ["f", "decrement"], ["p", "(data.items);"]],
  [["p", "    "], ["k", "return "], ["v", "order"], ["p", ";"]],
  [["p", "  });"]],
  [["p", "}"]],
];

const tests = [
  ["orders", "creates an order", "42"],
  ["orders", "rejects invalid input", "8"],
  ["inventory", "updates stock levels", "15"],
  ["auth", "blocks unauthorised access", "11"],
];

function CodeShowcase() {
  return (
    <div className="code-showcase" aria-hidden="true">
      <div className="editor">
        <div className="editor-tabs">
          <span className="active">orders.service.ts</span>
          <span>schema.sql</span>
        </div>
        <pre>
          {code.map((line, i) => (
            <div className="code-line" key={i}>
              <span className="ln">{i + 1}</span>
              {line.map(([cls, text], j) => (
                <span key={j} className={`tk-${cls}`}>
                  {text}
                </span>
              ))}
            </div>
          ))}
        </pre>
      </div>

      <div className="terminal">
        <div className="terminal-head">
          <span /><span /><span />
          <b>Terminal</b>
        </div>
        <pre>
          <div><span className="tk-g">$</span> npm test</div>
          {tests.map(([suite, name, ms]) => (
            <div key={name}>
              <span className="tk-g">✓</span> <span className="tk-m">{suite} ›</span> {name}{" "}
              <span className="tk-m">({ms} ms)</span>
            </div>
          ))}
          <div className="term-summary">
            Tests: <span className="tk-g">4 passed</span>, 4 total
          </div>
        </pre>
      </div>
    </div>
  );
}

export default CodeShowcase;
