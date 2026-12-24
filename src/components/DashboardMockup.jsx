import Icon from "./Icon";

// Decorative product illustration: a realistic business admin dashboard.
const nav = [
  { icon: "grid", label: "Dashboard", active: true },
  { icon: "cart", label: "Orders" },
  { icon: "users", label: "Customers" },
  { icon: "package", label: "Inventory" },
  { icon: "chart", label: "Reports" },
  { icon: "sliders", label: "Settings" },
];

const rows = [
  { id: "#1042", name: "Sarah M.", amount: "$1,240", status: "Paid" },
  { id: "#1041", name: "Rajan K.", amount: "$860", status: "Pending" },
  { id: "#1040", name: "Priya S.", amount: "$2,115", status: "Paid" },
  { id: "#1039", name: "David L.", amount: "$432", status: "Shipped" },
];

function DashboardMockup() {
  return (
    <div className="mockup" aria-hidden="true">
      <div className="mockup-window">
        <div className="mockup-bar">
          <span /><span /><span />
          <div className="mockup-url">
            <Icon name="lock" size={10} /> app.yourbusiness.com/dashboard
          </div>
        </div>

        <div className="mockup-app">
          <aside className="mockup-side">
            <div className="mockup-brand">
              <i /> <b>BizSuite</b>
            </div>
            {nav.map((n) => (
              <div key={n.label} className={`mockup-nav${n.active ? " active" : ""}`}>
                <Icon name={n.icon} size={12} /> {n.label}
              </div>
            ))}
          </aside>

          <div className="mockup-main">
            <div className="mockup-top">
              <div className="mockup-search">
                <Icon name="search" size={11} /> Search records…
              </div>
              <Icon name="bell" size={13} />
              <div className="mockup-avatar">AK</div>
            </div>

            <div className="mockup-kpis">
              <div><small>Revenue</small><b>$48.2k</b><em className="up">▲ 12%</em></div>
              <div><small>Orders</small><b>1,284</b><em className="up">▲ 8%</em></div>
              <div><small>Customers</small><b>342</b><em className="up">▲ 5%</em></div>
            </div>

            <div className="mockup-chart">
              <div className="mockup-chart-head">
                <b>Sales overview</b>
                <span>Last 6 months</span>
              </div>
              <svg viewBox="0 0 300 80" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#0066cc" stopOpacity="0.28" />
                    <stop offset="1" stopColor="#0066cc" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 62 C30 55 45 40 75 44 S120 58 150 38 S200 20 225 28 S270 12 300 8 V80 H0Z" fill="url(#area)" />
                <path d="M0 62 C30 55 45 40 75 44 S120 58 150 38 S200 20 225 28 S270 12 300 8" fill="none" stroke="#0066cc" strokeWidth="2" />
                <path d="M0 70 C40 66 70 60 100 62 S160 52 200 50 S260 40 300 36" fill="none" stroke="#00a651" strokeWidth="1.6" strokeDasharray="4 3" />
              </svg>
            </div>

            <div className="mockup-table">
              <div className="mockup-table-head">
                <b>Recent orders</b>
              </div>
              {rows.map((r) => (
                <div className="mockup-row" key={r.id}>
                  <span className="muted">{r.id}</span>
                  <span>{r.name}</span>
                  <span>{r.amount}</span>
                  <span className={`badge badge-${r.status.toLowerCase()}`}>{r.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mockup-float float-db">
        <div className="icon-box icon-box-green icon-box-sm">
          <Icon name="database" size={16} />
        </div>
        <div>
          <strong>Database synced</strong>
          <small>
            <i className="live-dot" /> PostgreSQL · just now
          </small>
        </div>
      </div>

      <div className="mockup-float float-secure">
        <div className="icon-box icon-box-sm">
          <Icon name="shield" size={16} />
        </div>
        <div>
          <strong>Secure access</strong>
          <small>Role-based permissions</small>
        </div>
      </div>
    </div>
  );
}

export default DashboardMockup;
