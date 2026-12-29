import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { qualityPanels, qualityParameters, qualityProcess } from "@/data/quality-assurance";
import "./quality-assurance.css";

export const metadata: Metadata = {
  title: "Quality Assurance | Afro Commodities",
  description: "Explore how Afro Commodities coordinates agricultural commodity sampling, inspection and quality checks against buyer requirements.",
  openGraph: { title: "Quality Assurance | Afro Commodities", description: "Quality coordination for agricultural commodity sourcing in Nigeria.", type: "website" },
};

export default function QualityAssurancePage() {
  return (
    <main id="main-content" className="quality-page">
      <section className="quality-hero">
        <Image src="/images/quality-assurance/hero.webp" alt="" fill priority sizes="100vw" className="quality-hero-image" />
        <div className="quality-hero-shade" />
        <div className="container quality-hero-copy">
          <nav className="quality-breadcrumb" aria-label="Breadcrumb"><Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">Quality Assurance</span></nav>
          <h1>Quality, reliability <em>and transparency</em></h1>
          <span className="quality-rule" />
          <p>Our quality assurance approach helps align agricultural commodities with agreed buyer requirements throughout sourcing.</p>
        </div>
        <svg className="quality-wave" viewBox="0 0 1440 45" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d6a32d" d="M0 36C170 0 270 6 420 25S760 48 970 30 1280 38 1440 8V45H0Z" />
          <path fill="#87a533" d="M0 42C170 12 290 16 440 32S760 48 970 35 1280 40 1440 16V45H0Z" />
          <path fill="#faf9f5" d="M0 45C170 24 290 26 450 39S780 50 980 40 1280 44 1440 26V45H0Z" />
        </svg>
      </section>

      <div className="quality-container quality-content">
        <ScrollReveal className="quality-commitment">
          <div className="quality-commitment-photo"><Image src="/images/quality-assurance/commitment.webp" alt="Illustrative cocoa beans and cocoa pod" fill sizes="35vw" /></div>
          <div className="quality-commitment-copy"><h2>Our Quality Commitment</h2><span className="quality-rule" /><p>We support quality discussions through clear specifications, coordinated sampling and appropriate checks. Our approach emphasises transparency and the requirements agreed with each buyer.</p></div>
          <div className="quality-commitment-mark"><Icon name="shield" /><span>Sourcing<br />Inspection<br />Verification<br />Traceability</span></div>
        </ScrollReveal>

        <ScrollReveal className="quality-parameters">
          <h2>Key Quality Parameters</h2><span className="quality-rule" />
          <p>Relevant factors depend on the commodity and agreed buyer specifications.</p>
          <ul className="quality-parameter-list">{qualityParameters.map((parameter, index) => <li key={parameter.title}>
            <ScrollReveal className="quality-parameter" staggerIndex={index}><Icon name={parameter.icon} /><h3>{parameter.title}</h3><p>{parameter.description}</p></ScrollReveal>
          </li>)}</ul>
          <div className="quality-parameter-summary">
            <Icon name="leaf" />
            <p>Discuss moisture, purity, foreign matter, colour and grade in line with buyer specifications.</p>
            <div className="quality-summary-photo"><Image src="/images/quality-assurance/parameters.webp" alt="Illustrative bowl of sesame seeds" fill sizes="35vw" /></div>
          </div>
        </ScrollReveal>

        <div className="quality-panel-grid">
          {qualityPanels.map((panel, index) => <ScrollReveal key={panel.title} className={`quality-panel-reveal quality-panel-position-${index + 1}`} staggerIndex={index % 2}>
            <section className="quality-panel">
              <div className="quality-panel-photo"><Image src={panel.image} alt="" fill sizes="(max-width: 760px) 45vw, 23vw" /></div>
              <div className="quality-panel-copy"><Icon name={panel.icon} /><div><h2>{panel.title}</h2><p>{panel.description}</p></div></div>
            </section>
          </ScrollReveal>)}
        </div>

        <ScrollReveal className="quality-process">
          <h2>Our Quality Assurance Process</h2><span className="quality-rule" />
          <p>A flexible workflow guided by each buyer’s requirements.</p>
          <ol className="quality-process-list">{qualityProcess.map((step, index) => <li key={step.title}>
            <span className="quality-process-icon"><Icon name={step.icon} /></span><span className="quality-process-number">{index + 1}</span><h3>{step.title}</h3>
            {index < qualityProcess.length - 1 && <Icon name="arrow" className="quality-process-arrow" />}
          </li>)}</ol>
        </ScrollReveal>

        <ScrollReveal className="quality-cta-reveal">
          <section className="quality-cta"><div><h2>Request a Sample <em>or a Quotation</em></h2><p>Discuss sampling and quality verification according to your requirements.</p>
            <div className="quality-actions"><EnquiryButton type="sample" icon="package">Request a Sample</EnquiryButton><EnquiryButton icon="mail" className="button button-outline-light">Request a Quotation</EnquiryButton></div>
          </div></section>
        </ScrollReveal>
        <p className="quality-image-note">Images are illustrative. Testing arrangements and specifications are subject to confirmation.</p>
      </div>
    </main>
  );
}
