import Link from "next/link";

export default function Footer() {
  return (
    <footer className="s16-footer">
      <div className="s16-container">
        <div className="s16-footer-main">
          <Link className="s16-brand" href="/" aria-label="SMRT16 home">
            <span className="s16-brand-mark">S16</span>
            <span className="s16-brand-name">SMRT16<small>TECHNOLOGY & SECURITY</small></span>
          </Link>
          <div className="s16-footer-links">
            <Link href="/#products">Platforms</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/terms">Terms and legal notice</Link>
            <a href="mailto:dev@smrt16.com">Contact</a>
          </div>
        </div>
        <p className="s16-footer-legal">SMRT16 and HRIH Investments are separate legal entities. Any proposed joint venture, intellectual-property contribution or future listing remains subject to definitive legal arrangements and applicable approvals.</p>
        <p className="s16-footer-legal">SMRT16 provides software and informational services. Information may be incomplete or delayed and is not financial, legal or tax advice. Digital assets carry risk. No token purchase, referral-reward or wallet-connection service is offered through this website.</p>
        <div className="s16-footer-bottom"><span>© {new Date().getFullYear()} SMRT16</span><span>Built with responsible technology.</span></div>
      </div>
    </footer>
  );
}
