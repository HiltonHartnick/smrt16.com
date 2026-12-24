import Head from "next/head";
import Topbar from "../components/Header/Topbar";
import Footer from "../components/Footer";

export default function TermsPage() {
  return (
    <>
      <Head>
        <title>Terms & Legal Notice | SMRT16</title>
        <meta name="description" content="SMRT16 website terms and product-boundary notice." />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Topbar />
      <main className="s16-site s16-inner-page">
        <section className="s16-section">
          <div className="s16-container s16-legal-copy">
            <p className="s16-eyebrow">LEGAL INFORMATION</p>
            <h1 className="s16-page-title">Terms & legal notice</h1>
            <div className="s16-draft-notice"><strong>Working draft for legal review.</strong> This page is a product-boundary and website notice, not a substitute for a signed customer agreement or advice from South African legal counsel.</div>
            <h2>1. About this website</h2>
            <p>This website describes software and informational services developed under SMRT16. Product availability, features and integrations are identified by their stated development status. A preview is not a production-service commitment.</p>
            <h2>2. Separate legal entities</h2>
            <p>SMRT16 and HRIH Investments are separate legal entities. HRIH Investments is intended to participate as a co-founder of a proposed SMRT16 joint venture. The final legal vehicle, shareholding, governance, intellectual-property ownership and contribution arrangements are subject to documentary verification and definitive signed agreements.</p>
            <p>No statement on this website represents that a proposed joint venture has completed incorporation, that a listing has been approved, or that any JSE listing, valuation or date is guaranteed.</p>
            <h2>3. Nature of the services</h2>
            <p>Current product development is focused on software, blockchain data inspection, research, security intelligence and related information services. Unless a separate written agreement and required approvals state otherwise, the services do not include investment management, personalised investment advice, brokerage, exchange operation, custody of customer assets, pooled investment, cryptocurrency trading or mining, copy trading or operation of a token sale or referral-reward programme.</p>
            <h2>4. Digital assets and legacy contracts</h2>
            <p>This website does not offer SMRT16 token purchases, token sales, referral rewards or wallet-connection functionality. Historical blockchain contracts, if any, are separate from the current products. A website rebuild does not modify, suspend or revoke an on-chain contract. Do not rely on historical token-sale or referral pages, and do not send funds based on legacy links or preview content.</p>
            <h2>5. Payments and subscriptions</h2>
            <p>No subscription checkout is currently enabled. PayPal and Yoco are the planned merchant payment rails, subject to legal, tax, accounting, provider and security approval. No cryptocurrency payment, wallet connection or token purchase is currently enabled or offered. Never send cryptocurrency based on a preview, legacy link or informal request. No payment is requested by this preview.</p>
            <h2>6. Information and availability</h2>
            <p>Blockchain and market information may be incomplete, delayed or unavailable. It is supplied for general informational and technical purposes and is not financial, legal or tax advice. Users remain responsible for their own decisions and for protecting their own credentials and wallets.</p>
            <h2>7. Security product status</h2>
            <p>The SMRT16 Security Firewall is under development. It must not be treated as protecting a website until the enforcement service is deployed, independently tested and expressly activated for that website under a separate service arrangement.</p>
            <h2>8. Third-party services</h2>
            <p>Products may rely on third-party networks, data providers, hosting and software. Their availability, licensing and terms may affect service delivery. Links to third-party sites do not imply endorsement.</p>
            <h2>9. Contact</h2>
            <p>For product and website enquiries, contact <a href="mailto:dev@smrt16.com">dev@smrt16.com</a>.</p>
            <p className="s16-smallprint">This notice is a working draft. Final customer terms, privacy notices, POPIA disclosures, payment terms and regulatory disclosures must be reviewed and approved before commercial launch.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
