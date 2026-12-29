import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CommodityCatalogue } from "@/components/commodity-catalogue";
import { EnquiryButton } from "@/components/enquiry-button";
import { Icon } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import "./catalogue.css";

export const metadata: Metadata = {
  title: "Our Commodities | Afro Commodities",
  description: "Explore Nigerian agricultural commodities available for sourcing, including sesame, hibiscus, cashew, ginger, soybeans and cocoa.",
  openGraph: { title: "Our Commodities | Afro Commodities", description: "Explore our agricultural commodity catalogue.", type: "website" },
};

export default function CommoditiesPage() {
  return (
    <main id="main-content" className="catalogue-page">
      <section className="catalogue-hero">
        <Image src="/images/catalogue/hero.webp" alt="" fill priority sizes="100vw" className="catalogue-hero-image" />
        <div className="catalogue-hero-shade" />
        <div className="catalogue-shell catalogue-hero-content">
          <nav className="catalogue-breadcrumb" aria-label="Breadcrumb">
            <Link href="/"><Icon name="home" /> Home</Link><span aria-hidden="true">›</span><span aria-current="page">Our Commodities</span>
          </nav>
          <h1>Our <em>Commodities</em></h1>
          <span className="catalogue-rule" />
          <p>A selected portfolio of Nigerian agricultural commodities for domestic and international markets.</p>
        </div>
        <svg className="catalogue-wave" viewBox="0 0 1440 45" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#d6a32d" d="M0 36C170 0 270 6 420 25S760 48 970 30 1280 38 1440 8V45H0Z" />
          <path fill="#87a533" d="M0 42C170 12 290 16 440 32S760 48 970 35 1280 40 1440 16V45H0Z" />
          <path fill="#faf9f5" d="M0 45C170 24 290 26 450 39S780 50 980 40 1280 44 1440 26V45Z" />
        </svg>
      </section>
      <div className="catalogue-shell catalogue-body">
        <CommodityCatalogue />
        <div className="catalogue-support">
          <ScrollReveal className="catalogue-support-wrap">
            <section className="catalogue-support-card">
              <Icon name="leaf" /><div><h2>Custom Sourcing</h2><p>Need a commodity not listed here? Discuss your sourcing requirements with us.</p>
                <Link href="/sourcing">Explore Sourcing <Icon name="arrow" /></Link></div>
            </section>
          </ScrollReveal>
          <ScrollReveal className="catalogue-support-wrap">
            <section className="catalogue-support-card catalogue-quality">
              <Icon name="shield" /><div><h2>Quality Assurance</h2><p>Learn how quality requirements are coordinated for each enquiry.</p>
                <Link href="/quality-assurance">Learn About Our Quality Process <Icon name="arrow" /></Link></div>
            </section>
          </ScrollReveal>
          <ScrollReveal className="catalogue-support-wrap">
            <section className="catalogue-support-card catalogue-quote">
              <Icon name="clipboard" /><div><h2>Request a Quotation</h2><p>Share your commodity requirements with our sourcing team.</p>
                <EnquiryButton className="button button-gold" icon="mail">Request a Quotation</EnquiryButton></div>
            </section>
          </ScrollReveal>
        </div>
        <ScrollReveal>
          <section className="catalogue-banner">
            <h2>Request a <em>Quotation</em></h2>
            <p>Tell us your commodity, quantity and destination to discuss sourcing options.</p>
            <EnquiryButton icon="mail">Request a Quotation</EnquiryButton>
          </section>
        </ScrollReveal>
        <p className="catalogue-disclosure">Images are illustrative. Supply and commercial details are subject to buyer requirements and supplier confirmation.</p>
      </div>
    </main>
  );
}
