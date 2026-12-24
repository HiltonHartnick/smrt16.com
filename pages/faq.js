import Head from "next/head";
import Topbar from "../components/Header/Topbar";
import Footer from "../components/Footer";

const faqs = [
  ["What does SMRT16 provide?", "SMRT16 develops software and informational services across digital-asset intelligence, blockchain research and security technology."],
  ["Does this website sell SMRT16 tokens?", "No. This website does not offer token purchases, token sales, referral rewards or wallet-connection functionality. Legacy on-chain contracts, if any, are separate from the current software products and are not promoted here."],
  ["Is Digital Asset Intelligence live?", "A private development preview exists for review. Live Polygon data reads and paid access remain gated until provider configuration, security testing, payment design and compliance review are complete."],
  ["Does the Security Firewall protect customer websites now?", "No. The Security Firewall is in development. Its edge enforcement service is not yet deployed for customer traffic, and the origin-egress SSRF/DNS-rebinding release gate remains open."],
  ["Can I pay for subscriptions in cryptocurrency?", "The intended first merchant payment rail is USDT on Polygon for SMRT16 software services. Checkout is not enabled. Do not send cryptocurrency to any address shown in a preview or shared outside an approved, server-generated invoice."],
  ["Is SMRT16 an exchange, broker or custodian?", "The current product design is limited to software, research and informational services. It is not being relaunched as an exchange, broker, custodian, pooled fund, copy-trading service or investment manager. The final regulatory perimeter remains subject to legal review."],
  ["What is the relationship between SMRT16 and HRIH Investments?", "SMRT16 and HRIH Investments are separate legal entities. HRIH Investments is intended to participate as a co-founder of a proposed SMRT16 joint venture. The final vehicle, ownership and IP arrangements remain subject to signed documents."],
  ["Where can I ask a question?", "Email dev@smrt16.com for product and development enquiries."]
];

export default function FAQPage() {
  return (
    <>
      <Head>
        <title>FAQ | SMRT16</title>
        <meta name="description" content="Frequently asked questions about SMRT16 software, intelligence and security products." />
        <meta property="og:title" content="FAQ | SMRT16" />
        <meta property="og:description" content="Answers about SMRT16 software, intelligence and security products." />
        <meta property="og:url" content="https://smrt16.co.za/faq" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://smrt16.co.za/faq" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <Topbar />
      <main className="s16-site s16-inner-page">
        <section className="s16-section">
          <div className="s16-container">
            <p className="s16-eyebrow">HELP & INFORMATION</p>
            <h1 className="s16-page-title">Frequently asked questions</h1>
            <div className="s16-faq-list">
              {faqs.map(([question, answer]) => <details key={question} className="s16-faq-item"><summary>{question}</summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
