import Head from "next/head";
import Topbar from "../components/Header/Topbar";
import Footer from "../components/Footer";

export default function PageNotFound() {
  return (
    <>
      <Head><title>Page not found | SMRT16</title><meta name="robots" content="noindex,nofollow" /></Head>
      <Topbar />
      <main className="s16-site s16-inner-page">
        <section className="s16-section">
          <div className="s16-container s16-not-found">
            <p className="s16-eyebrow">404 · NOT FOUND</p>
            <h1 className="s16-page-title">This page is not available.</h1>
            <p>The requested page may have moved or may belong to a retired legacy token, wallet or referral feature. Those features are no longer offered through this website.</p>
            <a className="s16-button s16-button-primary" href="/">Return to SMRT16</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
