// Decorative illustrations for the App, SEO and Digital Marketing services.
import { siGoogle, siFacebook, siInstagram, siTiktok } from "simple-icons";
import Icon from "./Icon";

function Brand({ icon, size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={`#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

/* ---------------- Mobile app ---------------- */

export function PhoneMockup() {
  return (
    <div className="phone-stage" aria-hidden="true">
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-screen">
          <div className="app-head">
            <div>
              <small>Good morning</small>
              <b>Welcome back 👋</b>
            </div>
            <div className="app-avatar">
              <Icon name="user" size={14} />
            </div>
          </div>

          <div className="app-balance">
            <small>This month's sales</small>
            <b>$12,480</b>
            <em>▲ 18% vs last month</em>
          </div>

          <div className="app-quick">
            {["cart", "users", "package", "chart"].map((i) => (
              <span key={i}>
                <Icon name={i} size={16} />
              </span>
            ))}
          </div>

          <div className="app-list-title">Recent activity</div>
          {[
            ["New order #2041", "2 min ago", "+$240"],
            ["Stock updated", "1 hr ago", "32 items"],
            ["Invoice paid", "Yesterday", "+$1,120"],
          ].map(([t, s, v]) => (
            <div className="app-item" key={t}>
              <i />
              <div>
                <b>{t}</b>
                <small>{s}</small>
              </div>
              <em>{v}</em>
            </div>
          ))}

          <div className="app-tabs">
            <Icon name="home" size={16} />
            <Icon name="chart" size={16} />
            <Icon name="bell" size={16} />
            <Icon name="user" size={16} />
          </div>
        </div>
      </div>

      <div className="mockup-float phone-toast">
        <div className="icon-box icon-box-green icon-box-sm">
          <Icon name="bell" size={16} />
        </div>
        <div>
          <strong>New order received</strong>
          <small>Push notification · now</small>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SEO ---------------- */

export function SerpMockup() {
  return (
    <div className="serp" aria-hidden="true">
      <div className="serp-window">
        <div className="serp-top">
          <Brand icon={siGoogle} size={20} />
          <div className="serp-search">
            software company near me
            <Icon name="search" size={14} />
          </div>
        </div>

        <div className="serp-results">
          <div className="serp-result highlight">
            <div className="serp-site">
              <span className="serp-fav" />
              <div>
                <b>yourbusiness.com</b>
                <small>https://yourbusiness.com › services</small>
              </div>
              <span className="serp-rank">#1</span>
            </div>
            <h4>Custom Software &amp; Web Development | Your Business</h4>
            <p>Trusted local experts in web apps, databases and mobile apps. Get a free quote today…</p>
            <div className="serp-stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <Icon key={i} name="star" size={11} />
              ))}
              <small>Rich snippet</small>
            </div>
          </div>

          {[1, 2].map((n) => (
            <div className="serp-result" key={n}>
              <div className="serp-site">
                <span className="serp-fav grey" />
                <div>
                  <i className="sk w40" />
                  <i className="sk w60" />
                </div>
              </div>
              <i className="sk w80 tall" />
              <i className="sk w100" />
              <i className="sk w70" />
            </div>
          ))}
        </div>
      </div>

      <div className="mockup-float serp-traffic">
        <div>
          <strong>Organic traffic</strong>
          <small>Last 6 months</small>
        </div>
        <svg viewBox="0 0 120 40" width="120" height="40">
          <path d="M0 34 L20 30 L40 31 L60 22 L80 18 L100 10 L120 4" fill="none" stroke="#00a651" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------------- Digital marketing ---------------- */

const channels = [
  { name: "Google Ads", icon: siGoogle, value: 82 },
  { name: "Facebook", icon: siFacebook, value: 64 },
  { name: "Instagram", icon: siInstagram, value: 51 },
  { name: "TikTok", icon: siTiktok, value: 33 },
];

export function CampaignMockup() {
  return (
    <div className="campaign" aria-hidden="true">
      <div className="campaign-window">
        <div className="campaign-head">
          <b>Campaign performance</b>
          <span>Last 30 days</span>
        </div>

        <div className="campaign-kpis">
          <div><small>Impressions</small><b>248k</b></div>
          <div><small>Clicks</small><b>9,412</b></div>
          <div><small>Leads</small><b>386</b></div>
        </div>

        <div className="campaign-channels">
          {channels.map((c) => (
            <div className="channel" key={c.name}>
              <span className="channel-name">
                <Brand icon={c.icon} /> {c.name}
              </span>
              <span className="channel-bar">
                <i style={{ width: `${c.value}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mockup-float campaign-badge">
        <div className="icon-box icon-box-sm">
          <Icon name="target" size={16} />
        </div>
        <div>
          <strong>Conversion tracking</strong>
          <small>Every lead measured</small>
        </div>
      </div>
    </div>
  );
}
