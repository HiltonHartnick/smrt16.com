import Head from "next/head";
import Topbar from "../../components/Header/Topbar";
import Footer from "../../components/Footer";

export default function RetiredStatisticsRoute() {
  return (
    <>
      <Head><title>Legacy statistics retired | SMRT16</title><meta name="robots" content="noindex,nofollow" /></Head>
      <Topbar />
      <main className="s16-site s16-inner-page"><section className="s16-section"><div className="s16-container s16-not-found"><p className="s16-eyebrow">LEGACY FEATURE RETIRED</p><h1 className="s16-page-title">Legacy account statistics are no longer available here.</h1><p>This route belonged to the former wallet and referral application. It is not part of the current SMRT16 software and information-services platform.</p><a className="s16-button s16-button-primary" href="/">Return to SMRT16</a></div></section></main>
      <Footer />
    </>
  );
}
