import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { exportProcess, exportServices, prospectiveMarkets, tradeTerms } from "@/data/export-logistics";
import "./export-logistics.css";

export const metadata: Metadata = {
  title: "Export & Logistics | Afro Commodities",
  description: "Explore export preparation, documentation and logistics coordination for Nigerian agricultural commodities.",
  openGraph: { title: "Export & Logistics | Afro Commodities", description: "Agricultural export coordination guided by buyer requirements.", type: "website" },
};

export default function ExportLogisticsPage() {
  return (
    <main id="main-content" className="export-page">
      <section className="export-hero">
        <Image src="/images/export-logistics/hero.webp" alt="" fill priority sizes="100vw" className="export-hero-image" />
        <div className="export-hero-shade" />
        <div className="container export-hero-copy">
          <nav className="export-breadcrumb" aria-label="Breadcrumb"><Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">Export & Logistics</span></nav>
          <h1>Connecting Nigerian commodities to <em>global markets</em></h1>
          <span className="export-rule" />
          <p>We facilitate export preparation, documentation and logistics discussions for Nigerian agricultural commodities.</p>
        </div>
        <svg className="export-wave" viewBox="0 0 1440 45" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d6a32d" d="M0 36C170 0 270 6 420 25S760 48 970 30 1280 38 1440 8V45H0Z" />
          <path fill="#87a533" d="M0 42C170 12 290 16 440 32S760 48 970 35 1280 40 1440 16V45H0Z" />
          <path fill="#faf9f5" d="M0 45C170 24 290 26 450 39S780 50 980 40 1280 44 1440 26V45Z" />
        </svg>
      </section>

      <div className="export-container export-content">
        <ScrollReveal className="export-intro">
          <div className="export-intro-copy"><h2>Our Export Services</h2><span className="export-rule" /><p>We support trade coordination from commodity preparation and documentation to discussing freight and delivery arrangements.</p></div>
          <div className="export-intro-photo"><Image src="/images/export-logistics/overview.webp" alt="Illustrative forklift and agricultural sacks" fill sizes="40vw" /></div>
          <ol className="export-intro-steps">{exportProcess.map(step => <li key={step.title}><Icon name={step.icon} /><span>{step.short}</span></li>)}</ol>
        </ScrollReveal>

        <div className="export-services-grid">
          {exportServices.map((service, index) => <ScrollReveal key={service.title} className="export-service-reveal" staggerIndex={index % 3}>
            <section className={`export-service export-service-${index + 1}`}>
              <div className="export-service-photo"><Image src={`/images/export-logistics/${service.image}.webp`} alt="" fill sizes="(max-width: 760px) 42vw, 18vw" /></div>
              <div className="export-service-copy"><Icon name={service.icon} /><div><h2>{service.title}</h2><p>{service.description}</p>
                {index === 5 && <ul className="export-terms" aria-label="Examples of trade terms">{tradeTerms.map(term => <li key={term}>{term}</li>)}</ul>}
              </div></div>
            </section>
          </ScrollReveal>)}
        </div>

        <div className="export-bottom-grid">
          <ScrollReveal className="export-process">
            <h2>Our Export Process</h2><span className="export-rule" /><p>Each arrangement depends on the commodity, destination and agreed requirements.</p>
            <ol className="export-process-list">{exportProcess.map((step, index) => <li key={step.title}>
              <span><Icon name={step.icon} /></span><h3>{index + 1}. {step.title}</h3>
              {index < exportProcess.length - 1 && <Icon name="arrow" className="export-arrow" />}
            </li>)}</ol>
          </ScrollReveal>
          <ScrollReveal className="export-markets">
            <div><h2>Prospective Destination Markets</h2><p>Potential markets are assessed against buyer demand and destination requirements.</p>
              <ul className="export-market-list">{prospectiveMarkets.map(market => <li key={market}>{market}</li>)}<li>Other markets</li></ul>
            </div>
            <div className="export-market-photo"><Image src="/images/export-logistics/markets.webp" alt="Illustrative globe overlooking a port" fill sizes="20vw" /></div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="export-cta-reveal">
          <section className="export-cta"><h2>Let’s Move Your Commodities <em>to Market</em></h2>
            <p>Discuss your commodity, destination and logistics requirements with our team.</p>
            <div className="export-actions"><EnquiryButton icon="mail">Request a Quotation</EnquiryButton><EnquiryButton type="contact" icon="mail" className="button button-outline-light">Contact Us</EnquiryButton></div>
          </section>
        </ScrollReveal>
        <p className="export-image-note">Images are illustrative. Export arrangements are subject to confirmation for each transaction.</p>
      </div>
    </main>
  );
}
