import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { sourcingPanels, sourcingProcess } from "@/data/sourcing";
import "./sourcing.css";

export const metadata: Metadata = {
  title: "Commodity Sourcing | Afro Commodities",
  description: "Explore agricultural commodity sourcing in Nigeria, from sharing requirements and coordinating samples to discussing commercial terms.",
  openGraph: { title: "Commodity Sourcing | Afro Commodities", description: "Agricultural sourcing and brokerage support for domestic and international buyers.", type: "website" },
};

export default function SourcingPage() {
  return (
    <main id="main-content" className="sourcing-page">
      <section className="sourcing-hero">
        <Image src="/images/sourcing/hero.webp" alt="" fill priority sizes="100vw" className="sourcing-hero-image" />
        <div className="sourcing-hero-shade" />
        <div className="container sourcing-hero-copy">
          <nav aria-label="Breadcrumb" className="sourcing-breadcrumb"><Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">Commodity Sourcing</span></nav>
          <h1>Commodity <em>Sourcing</em></h1>
          <span className="sourcing-rule" />
          <p>A reliable and transparent sourcing service connecting buyer requirements with Nigerian producers and suppliers, from sampling to brokerage support.</p>
        </div>
        <svg className="sourcing-wave" viewBox="0 0 1440 45" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d6a32d" d="M0 36C170 0 270 6 420 25S760 48 970 30 1280 38 1440 8V45H0Z" />
          <path fill="#87a533" d="M0 42C170 12 290 16 440 32S760 48 970 35 1280 40 1440 16V45H0Z" />
          <path fill="#faf9f5" d="M0 45C170 24 290 26 450 39S780 50 980 40 1280 44 1440 26V45H0Z" />
        </svg>
      </section>

      <div className="sourcing-container">
        <ScrollReveal className="sourcing-intro">
          <h2>Our Sourcing Approach</h2><span className="sourcing-rule" />
          <p>We review your commodity requirements, identify potential suppliers, coordinate samples and quality checks, and support commercial discussions from sourcing to agreed delivery arrangements.</p>
        </ScrollReveal>

        <section className="sourcing-process" aria-labelledby="sourcing-process-title">
          <ScrollReveal className="sourcing-process-heading"><h2 id="sourcing-process-title">Our Sourcing Process</h2><p>A structured approach to reviewing requirements, quality and potential supply.</p></ScrollReveal>
          <ol className="sourcing-process-list">
            {sourcingProcess.map((step, index) => <li key={step.title}>
              <ScrollReveal className="sourcing-step" staggerIndex={index}>
                <span className="sourcing-step-icon"><Icon name={step.icon} /></span>
                <h3><span className="sourcing-step-number">{index + 1}. </span><span className="sourcing-step-long">{step.title}</span><span className="sourcing-step-short">{step.short}</span></h3>
                <p>{step.description}</p>
              </ScrollReveal>
              {index < sourcingProcess.length - 1 && <Icon name="arrow" className="sourcing-arrow" />}
            </li>)}
          </ol>
        </section>

        <div className="sourcing-panels">
          {sourcingPanels.map((panel, index) => <ScrollReveal key={panel.title} className="sourcing-panel-reveal" staggerIndex={index % 2}>
            <section className={`sourcing-panel sourcing-panel-${index + 1}`}>
              <div className="sourcing-panel-photo"><Image src={panel.image} alt="" fill sizes="(max-width: 760px) 45vw, 28vw" /></div>
              <div className="sourcing-panel-copy"><span className="sourcing-panel-icon"><Icon name={panel.icon} /></span><div><h2>{panel.title}</h2><p>{panel.description}</p></div></div>
              {index === 2 && <div className="sourcing-commodity-photo"><Image src="/images/sourcing/commodities.webp" alt="Illustrative selection of agricultural commodities" fill sizes="28vw" /></div>}
            </section>
          </ScrollReveal>)}
        </div>

        <ScrollReveal className="sourcing-cta-reveal">
          <section className="sourcing-cta">
            <div><h2>Enquire About <em>Commodity Sourcing</em></h2><span className="sourcing-rule" /></div>
            <p>Share your commodity requirements and we can explore suitable sourcing options with you.</p>
            <div className="sourcing-actions"><EnquiryButton icon="mail">Request a Quotation</EnquiryButton><EnquiryButton type="contact" icon="mail" className="button button-outline-light">Contact Us</EnquiryButton></div>
          </section>
        </ScrollReveal>
        <p className="sourcing-image-note">Images are illustrative.</p>
      </div>
    </main>
  );
}
