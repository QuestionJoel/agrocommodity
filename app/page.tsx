import Image from "next/image";
import { EnquiryButton } from "@/components/enquiry-button";
import { CommodityCard } from "@/components/commodity-card";
import { Icon, type IconName } from "@/components/icon";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { featuredCommodities } from "@/data/commodities";
import { company, sourcingSteps } from "@/data/site";

const qualityTopics: { label: string; icon: IconName }[] = [
  { label: "Moisture", icon: "drop" },
  { label: "Purity", icon: "leaf" },
  { label: "Grade", icon: "layers" },
  { label: "Packaging", icon: "package" },
  { label: "Testing", icon: "flask" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export default function Home() {
  return (
    <main id="main-content">
      <section id="home" className="hero">
        <Image className="hero-image" src="/images/home/hero.webp" alt="" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <h1>Connecting African Agriculture to <em>Global Markets.</em></h1>
          <p>Afro Commodities helps businesses source agricultural commodities from Nigeria through supplier coordination, commodity brokerage and trade support.</p>
          <div className="hero-actions">
            <EnquiryButton icon="file" />
            <a className="button button-outline-light" href="#commodities"><Icon name="leaf" />Explore Commodities</a>
          </div>
        </div>
      </section>

      <section id="about" className="section about-section">
        <div className="container about-grid">
          <ScrollReveal variant="fade-right"><div className="photo about-photo"><Image src="/images/home/about.webp" alt="Illustrative portrait of a farmer in a green agricultural field" fill sizes="(max-width: 760px) 100vw, 45vw" /></div></ScrollReveal>
          <ScrollReveal variant="fade-left" className="section-copy">
            <Eyebrow>About Afro Commodities</Eyebrow>
            <h2>Your Agricultural Sourcing Partner in Nigeria</h2>
            <p>Afro Commodities is an agricultural commodity trading brand of {company.parent} ({company.parentShort}), based in {company.location}.</p>
            <p>Our focus is connecting farmers, agricultural suppliers and commodity buyers through organised sourcing, transparent communication and commercially practical trading solutions.</p>
            <a className="button button-green about-home-link" href="/about">Learn More About Us <Icon name="arrow" /></a>
          </ScrollReveal>
        </div>
      </section>

      <section id="commodities" className="section commodities-section">
        <div className="container">
          <ScrollReveal className="section-copy">
            <Eyebrow>Our Commodities</Eyebrow>
            <h2>Explore Our Agricultural Commodities</h2>
            <p>Connecting Nigerian agricultural commodities to domestic and global markets.</p>
            <p>Afro Commodities facilitates the sourcing, procurement, brokerage and supply of agricultural commodities through producer and supplier networks, with a focus on quality, transparency and reliable commercial partnerships.</p>
            <p className="image-disclosure">Product images are illustrative.</p>
          </ScrollReveal>
          <div className="commodities-grid">
            {featuredCommodities.map((commodity, index) => (
              <ScrollReveal key={commodity.id} className="commodity-reveal" staggerIndex={index}>
                <CommodityCard commodity={commodity} />
              </ScrollReveal>
            ))}
          </div>
          <div className="catalogue-action">
            <p>Additional commodities can be sourced upon request.</p>
            <a className="button button-green" href="/commodities">View All Commodities <Icon name="arrow" /></a>
          </div>
        </div>
      </section>

      <section id="sourcing" className="section sourcing-section">
        <div className="container">
          <ScrollReveal className="process-heading section-copy"><Eyebrow>Our Sourcing Process</Eyebrow><h2>How We Work</h2><p>A simple and transparent process to meet your commodity needs.</p></ScrollReveal>
          <ol className="process-list">
            {sourcingSteps.map((step, index) => <li key={step.title}>
              <ScrollReveal className="step-reveal" staggerIndex={index}><div className="step-card"><Icon name={step.icon} /><h3>{index + 1}. {step.title}</h3><p>{step.description}</p></div></ScrollReveal>
              {index < sourcingSteps.length - 1 && <Icon className="step-arrow" name="arrow" />}
            </li>)}
          </ol>
        </div>
      </section>

      <section id="quality" className="section quality-section">
        <div className="container quality-grid">
          <ScrollReveal variant="fade-right"><div className="photo quality-photo"><Image src="/images/home/quality.webp" alt="Illustrative quality inspection of dried hibiscus and sesame seeds" fill sizes="(max-width: 760px) 100vw, 48vw" /></div></ScrollReveal>
          <ScrollReveal variant="fade-left" className="section-copy">
            <Eyebrow>Quality Assurance</Eyebrow>
            <h2>Quality Begins With Clear Specifications</h2>
            <p>We prioritise understanding buyer requirements and coordinating appropriate sampling, inspection and testing arrangements.</p>
            <ul className="quality-topics">{qualityTopics.map((topic) => <li key={topic.label}><Icon name={topic.icon} />{topic.label}</li>)}</ul>
          </ScrollReveal>
        </div>
      </section>

      <section id="suppliers" className="section invitations-section">
        <div className="container invitation-grid">
          <ScrollReveal className="invitation-reveal"><article className="invitation supplier-panel">
            <Image src="/images/home/supplier.webp" alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <div className="invitation-content"><Icon name="users" /><ScrollReveal><h2>Grow Your Business With Afro Commodities</h2></ScrollReveal><ScrollReveal staggerIndex={1}><p>Are you a farmer, cooperative, processor or commodity merchant? Introduce your products and explore commercial opportunities.</p></ScrollReveal><ScrollReveal staggerIndex={2}><EnquiryButton type="supplier" icon="users" /></ScrollReveal></div>
          </article></ScrollReveal>
          <ScrollReveal className="invitation-reveal"><article id="buyers" className="invitation buyer-panel">
            <Image src="/images/home/port.webp" alt="" fill sizes="(max-width: 760px) 100vw, 50vw" />
            <div className="invitation-content"><Icon name="globe" /><ScrollReveal><h2>Looking for Agricultural Commodities From Nigeria?</h2></ScrollReveal><ScrollReveal staggerIndex={1}><p>Share your purchasing requirements and let us explore suitable sourcing options for your business.</p></ScrollReveal><ScrollReveal staggerIndex={2}><EnquiryButton icon="file" /></ScrollReveal></div>
          </article></ScrollReveal>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <ScrollReveal className="container contact-content" variant="zoom-in"><Eyebrow>Get in Touch</Eyebrow><h2>Let’s Work Together</h2><p>Have a commodity enquiry, supply interest or business proposal? We are ready to hear from you.</p><EnquiryButton type="contact" icon="mail" /></ScrollReveal>
      </section>
    </main>
  );
}
