import Head from "next/head";
import Link from "next/link";
import Topbar from "../components/Header/Topbar";
import Footer from "../components/Footer";

const products = [
  {
    id: "intelligence",
    number: "01",
    title: "Digital Asset Intelligence",
    status: "Private preview pending release",
    description: "Read-only blockchain research, transaction inspection, address intelligence and verifiable research artefacts.",
    href: "#contact",
    action: "Request a private preview",
  },
  {
    id: "security-firewall",
    number: "02",
    title: "Security Firewall",
    status: "In development",
    description: "A planned edge-security platform for website protection, policy controls, rate limiting and security-event visibility.",
    href: "#security-firewall",
    action: "View development status",
  },
  {
    id: "enterprise",
    number: "03",
    title: "Enterprise technology",
    status: "Roadmap",
    description: "Research, data and software services for developers, businesses and institutional technology teams.",
    href: "#contact",
    action: "Discuss a requirement",
  },
];

export default function HomePage() {
  return (
    <>
      <Head>
        <title>SMRT16 | Technology, Intelligence & Security</title>
        <meta name="description" content="SMRT16 develops digital-asset intelligence, blockchain research and security technology." />
        <meta name="robots" content="index,follow" />
        <meta property="og:title" content="SMRT16 | Technology, Intelligence & Security" />
        <meta property="og:description" content="Software, blockchain intelligence and security technology from SMRT16." />
        <meta property="og:url" content="https://smrt16.co.za/" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://smrt16.co.za/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="SMRT16 | Technology, Intelligence & Security" />
        <meta name="twitter:description" content="Software, blockchain intelligence and security technology from SMRT16." />
        <meta name="theme-color" content="#050B14" />
      </Head>
      <Topbar />
      <main className="s16-site">
        <section className="s16-hero">
          <div className="s16-container s16-hero-grid">
            <div className="s16-hero-copy">
              <p className="s16-eyebrow">SMRT16 · TECHNOLOGY & SECURITY</p>
              <h1>Build with clarity.<br /><span>Operate with confidence.</span></h1>
              <p className="s16-lead">SMRT16 develops software and information services across blockchain intelligence, digital-asset research and edge security.</p>
              <div className="s16-hero-actions">
                <a className="s16-button s16-button-primary" href="#products">Explore our platforms</a>
                <a className="s16-button s16-button-ghost" href="#about">About SMRT16</a>
              </div>
              <p className="s16-note">Technology and informational services only. No token sale, referral-reward programme, exchange, brokerage, custody or investment-management service is offered through this website.</p>
            </div>
            <div className="s16-signal-card" aria-label="SMRT16 platform focus">
              <div className="s16-signal-orbit"><span> S16 </span></div>
              <div className="s16-signal-meta"><span>RESEARCH</span><span>INTELLIGENCE</span><span>SECURITY</span></div>
              <div className="s16-signal-line" />
              <p>Independent information.<br /><strong>Secure technology.</strong></p>
            </div>
          </div>
        </section>

        <section className="s16-section" id="products">
          <div className="s16-container">
            <div className="s16-section-heading">
              <p className="s16-eyebrow">OUR PLATFORMS</p>
              <h2>Technology with a clear purpose.</h2>
              <p>Each product has its own development lifecycle, operating controls and release status.</p>
            </div>
            <div className="s16-product-grid">
              {products.map((product) => (
                <article className="s16-product-card" id={product.id} key={product.id}>
                  <div className="s16-product-top"><span>{product.number}</span><small>{product.status}</small></div>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <Link href={product.href}>{product.action} <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="s16-section s16-section-alt" id="security-firewall">
          <div className="s16-container s16-two-column">
            <div>
              <p className="s16-eyebrow">SECURITY FIREWALL · DEVELOPMENT STATUS</p>
              <h2>Protection must be proven, not promised.</h2>
              <p className="s16-body">The SMRT16 Security Firewall is being engineered with tenant-aware policies, edge controls, rate limiting, security analytics and origin-resilience capabilities.</p>
              <p className="s16-body">The edge enforcement service is not yet deployed for customer traffic. Until origin-egress security, tenant isolation and operational tests are complete, this platform must not be represented as actively protecting production websites.</p>
            </div>
            <div className="s16-status-panel">
              <div><span className="s16-status-dot" /> <strong>Development preview</strong></div>
              <ul>
                <li>Dashboard and authentication foundation</li>
                <li>Firewall policy and analytics modules</li>
                <li>Cloudflare Worker enforcement under validation</li>
                <li>Origin SSRF and DNS-rebinding release gate remains open</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="s16-section" id="about">
          <div className="s16-container s16-about">
            <p className="s16-eyebrow">ABOUT SMRT16</p>
            <h2>Independent products.<br /><span>Responsible engineering.</span></h2>
            <p className="s16-body">SMRT16 is a separate legal entity from HRIH Investments. HRIH Investments is intended to participate as a co-founder of a proposed SMRT16 joint venture. The final vehicle, ownership, intellectual-property contributions and governance arrangements remain subject to documentary verification and definitive agreements.</p>
            <p className="s16-body">A future joint venture or listing is a strategic intention only. No JSE approval, listing, valuation or listing date is represented as completed or guaranteed.</p>
          </div>
        </section>

        <section className="s16-contact" id="contact">
          <div className="s16-container s16-contact-inner">
            <div><p className="s16-eyebrow">LET&apos;S BUILD</p><h2>Have a technology requirement?</h2><p>Contact the SMRT16 team to discuss research, software or security-platform requirements.</p></div>
            <a className="s16-button s16-button-primary" href="mailto:dev@smrt16.com">Contact SMRT16</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
