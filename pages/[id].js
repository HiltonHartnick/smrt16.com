import Head from "next/head";
import Topbar from "../components/Header/Topbar";
import Footer from "../components/Footer";

export default function RetiredLegacyRoute() {
  return (
    <>
      <Head><title>Legacy route retired | SMRT16</title><meta name="robots" content="noindex,nofollow" /></Head>
      <Topbar />
      <main className="s16-site s16-inner-page"><section className="s16-section"><div className="s16-container s16-not-found"><p className="s16-eyebrow">LEGACY FEATURE RETIRED</p><h1 className="s16-page-title">This wallet and referral route has been retired.</h1><p>SMRT16 no longer offers token-purchase, wallet-connection or referral-reward functionality through this website. Historical on-chain contracts are separate and are not changed by this website update.</p><p>Do not send funds or connect a wallet through an old link. Visit the current software and research platform information instead.</p><a className="s16-button s16-button-primary" href="/">Go to the current SMRT16 website</a></div></section></main>
      <Footer />
    </>
  );
}
