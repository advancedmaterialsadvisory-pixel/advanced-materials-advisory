import { insights } from "../content/insights.mjs";
import ApplicationDrawing from "./ApplicationDrawing.jsx";
import "./ama-home.css";

const profile = {
  name: "Darek Swidron",
  email: "advanced.materials.advisory@gmail.com",
  linkedIn: "https://www.linkedin.com/in/darek-swidron/",
  calendly: "https://calendly.com/advanced-materials-advisory/30min",
};

const materials = [
  "MMA adhesives",
  "Epoxy / epoxide systems",
  "UV-curing adhesives",
  "Silicone adhesives and sealants",
  "Acrylic adhesives",
  "Thermally conductive adhesives and gap fillers",
  "Electrically insulating adhesives",
  "Potting and encapsulation systems",
  "Structural adhesives",
  "Bonding and functional tapes",
  "Sealants and spacers",
  "Composite materials and lightweight structures",
  "Sensor bonding, sealing and protection materials",
  "Thermal and electrical management materials for electronics",
];

const applications = [
  {
    title: "Automotive Body-in-White",
    subtitle: "BIW bonding, sealing and lightweighting",
    text: "Structural adhesives, sealants, tapes, spacers and composite-related solutions for body structure, crash performance, stiffness, corrosion protection and production efficiency.",
    drawing: "biw",
  },
  {
    title: "Electric Vehicles",
    subtitle: "E-mobility platforms and powertrain systems",
    text: "Bonding, sealing, insulation and thermal management solutions for EV platforms, modules, electronics, powertrain components and lightweight assemblies.",
    drawing: "ev",
  },
  {
    title: "Battery Packs & Modules",
    subtitle: "Cell, module and pack-level applications",
    text: "MMA, epoxy, silicone, acrylic, thermally conductive, electrically insulating and potting systems for battery safety, fixation, heat transfer, insulation and serviceability.",
    drawing: "battery",
  },
  {
    title: "ADAS & Vehicle Electronics",
    subtitle: "Sensors, cameras, radar, LiDAR and control units",
    text: "Adhesives, tapes, thermal interface materials, sealing, potting and encapsulation solutions for sensor protection, vibration resistance, weather sealing, thermal management and reliable electronics integration.",
    drawing: "adas",
  },
  {
    title: "EV Charging Stations",
    subtitle: "Public, private and fleet charging infrastructure",
    text: "Potting, sealing, gasketing, tapes, thermal interface and insulation solutions for charger housings, connectors, cable management, outdoor durability and long-term system reliability.",
    drawing: "charging",
  },
  {
    title: "Power Electronics",
    subtitle: "Converters, inverters, control units and high-voltage electronics",
    text: "Thermal interface materials, electrically insulating adhesives, potting, encapsulation, sealing and tapes for heat management, protection, vibration resistance and reliable electronics integration.",
    drawing: "power",
  },
  {
    title: "Battery Energy Storage Systems",
    subtitle: "BESS for stationary energy storage",
    text: "Bonding, sealing, insulation, potting, thermal management and fire-safety-related material solutions for energy storage modules, racks and containers.",
    drawing: "bess",
  },
  {
    title: "Composite Materials",
    subtitle: "Lightweight structures and functional assemblies",
    text: "Composite bonding, surface preparation, structural adhesives, films, tapes, spacers and hybrid material approaches for weight reduction and performance.",
    drawing: "composite",
  },
];

const applicationDetails = [
  ["Panel and hem-flange bonding", "Seam sealing and corrosion protection", "Dissimilar-material joining"],
  ["Battery and powertrain mounting", "Weather sealing and gasketing", "Electrical and thermal insulation"],
  ["Cell-to-module and cell-to-pack bonding", "Cooling plate attachment and gap filling", "Housing sealing and electrical insulation"],
  ["Camera and sensor attachment", "Housing and connector sealing", "PCB protection and encapsulation"],
  ["Charger enclosure sealing", "Connector and cable fixation", "Thermal interfaces and potting"],
  ["Heat transfer to heat sinks", "Electrical insulation and encapsulation", "Vibration resistance and housing sealing"],
  ["Module and rack assembly", "Thermal interface materials", "Container sealing and electrical insulation"],
  ["Structural composite bonding", "Bonding films and surface preparation", "Lightweight panel assembly"],
];

const audiences = [
  {
    id: "for-oems",
    label: "For OEMs & Tier-1s",
    title: "Choose materials with confidence.",
    intro: "For engineering, validation, production, quality and purchasing teams evaluating a new design or a second source.",
    items: ["Material and application reviews", "Supplier and product comparisons", "Qualification and test planning", "Cost reduction and second sourcing"],
    cta: "Discuss your application",
    subject: "AMA | OEM / Tier-1 application enquiry",
  },
  {
    id: "for-suppliers",
    label: "For material manufacturers",
    title: "Find the right customers and applications.",
    intro: "For adhesive, tape, sealant and functional material producers, converters and distributors growing their industrial business.",
    items: ["Market entry and application mapping", "Target account and partner research", "Competitor and product positioning", "Technical-commercial sales strategy"],
    cta: "Discuss your market",
    subject: "AMA | Material supplier market enquiry",
  },
];

const offers = [
  {
    title: "Expert consultation",
    description: "A focused discussion of your material choice, application, supplier or market question.",
    deliverable: "A clear set of next steps and questions to resolve.",
    cta: "Book an introductory call",
    href: profile.calendly,
  },
  {
    title: "Application & supplier review",
    description: "Compare candidate material technologies and suppliers against your application requirements.",
    deliverable: "A structured comparison, trade-offs and validation priorities.",
    cta: "Request a quote",
    href: emailLink("AMA | Application & supplier review"),
  },
  {
    title: "Market & application sprint",
    description: "A fixed-scope study for launching a product, entering a market or developing target accounts.",
    deliverable: "Application fit matrix, market and customer priorities, positioning and a 30-day action plan.",
    price: "Typical project: €1,500–€2,500, depending on scope.",
    cta: "Discuss the sprint",
    href: emailLink("AMA | Market & application sprint"),
  },
];

function emailLink(subject) {
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
}

function Button({ href, children, variant = "primary" }) {
  return <a className={`ama-button ama-button--${variant}`} href={href}>{children}<span aria-hidden="true">→</span></a>;
}

function Brand() {
  return <a className="ama-brand" href="#top" aria-label="Advanced Materials Advisory home">
    <span className="ama-mark" aria-hidden="true">AMA<span></span></span>
    <span><strong>Advanced Materials Advisory</strong><small>By Darek Swidron</small></span>
  </a>;
}

const navigation = [
  ["/tape-finder/", "Tape Finder"],
  ["#applications", "Applications"],
  ["#services", "Advisory"],
  ["/insights/", "Insights"],
  ["#about", "About"],
];

// The mobile menu is a <details> element, so it has to be closed after a link is chosen.
const closeMenu = (event) => event.currentTarget.closest("details")?.removeAttribute("open");

function Navigation({ mobile = false }) {
  return <nav className={mobile ? "ama-mobile-nav" : "ama-nav"} aria-label={mobile ? "Mobile navigation" : "Main navigation"}>
    {navigation.map(([href, label]) => <a key={href} href={href} onClick={mobile ? closeMenu : undefined}>{label}</a>)}
    {mobile && <a href="#contact" onClick={closeMenu}>Contact</a>}
    {mobile && <a href={profile.calendly} onClick={closeMenu}>Book a call</a>}
  </nav>;
}

function ApplicationCard({ item, index }) {
  return <article className="ama-app-card">
    <div className="ama-app-photo">
      <ApplicationDrawing name={item.drawing} />
      <div className="ama-app-overlay"><span> {item.subtitle} </span><h3>{item.title}</h3></div>
    </div>
    <div className="ama-app-content">
      <p>{item.text}</p>
      <details className="ama-app-details">
        <summary>Explore applications</summary>
        <ul>{applicationDetails[index].map(text => <li key={text}>{text}</li>)}</ul>
        <a className="ama-text-link" href={emailLink(`AMA | ${item.title} material enquiry`)}>Discuss this application →</a>
      </details>
    </div>
  </article>;
}

export default function App() {
  return <div className="ama-home">
    <a className="ama-skip" href="#main-content">Skip to content</a>
    <header className="ama-header">
      <div className="ama-container ama-header-inner">
        <Brand />
        <Navigation />
        <a className="ama-button ama-header-cta" href={profile.calendly}>Book a call <span aria-hidden="true">→</span></a>
        <details className="ama-mobile-menu">
          <summary aria-label="Open navigation">☰</summary>
          <Navigation mobile />
        </details>
      </div>
    </header>
    <main id="main-content">
      <section id="top" className="ama-hero">
        <div className="ama-container ama-hero-grid">
          <div className="ama-hero-copy">
            <p className="ama-eyebrow">Automotive · Mobility · Energy · Industrial</p>
            <h1>Advanced materials for <span>mobility &amp; energy.</span></h1>
            <p className="ama-lead">Independent technical and commercial advice on adhesives, tapes, sealants and thermal management for OEMs, Tier-1s and material suppliers.</p>
            <div className="ama-actions">
              <Button href="/tape-finder/">Explore the Tape Finder</Button>
              <Button href={profile.calendly} variant="outline">Book a consultation</Button>
            </div>
            <div className="ama-hero-proof">
              <div><strong>25+ years</strong><span>Industrial experience</span></div>
              <div><strong>OEM / Tier-1</strong><span>Engineering to purchasing</span></div>
              <div><strong>EMEA</strong><span>International market expertise</span></div>
            </div>
          </div>
          <div className="ama-hero-visual">
            <img src="/ama-battery-assembly.jpg" alt="Illustrative industrial battery pack assembly and sealant dispensing" width="1200" height="800" fetchPriority="high" />
            <div className="ama-hero-caption"><span>Illustrative battery assembly</span><strong>Bonding. Sealing.<br/>Thermal management.</strong></div>
          </div>
        </div>
      </section>

      <section id="tape-comparison" className="ama-finder">
        <div className="ama-container ama-finder-grid">
          <div>
            <p className="ama-eyebrow">Free comparison tool</p>
            <h2>Find an alternative to your tape.</h2>
            <p className="ama-finder-count"><strong>{Number(import.meta.env.VITE_TAPE_COUNT).toLocaleString("en-US")} tapes, pads &amp; sheets</strong> in our database.</p>
            <p>Search by product type, manufacturer or product number. Compare published technical values, check the differences and open the manufacturer sources. Start with a product you already use.</p>
            <div className="ama-actions">
              <Button href="/tape-finder/" variant="bright">Open Tape Finder</Button>
            </div>
          </div>
          <div className="ama-finder-snapshot">
            <div className="ama-snapshot-top"><span>Product comparison</span><span className="ama-status-dot">Free access</span></div>
            <div className="ama-snapshot-stats"><div><strong>{Number(import.meta.env.VITE_TRADITIONAL_TAPE_COUNT).toLocaleString("en-US")}</strong><span>Foam, film, nonwoven &amp; transfer tapes</span></div><div><strong>{Number(import.meta.env.VITE_THERMAL_COUNT).toLocaleString("en-US")}</strong><span>Thermal tapes, pads &amp; sheets</span></div></div>
            <div className="ama-snapshot-rows">
              <p><span>01</span> Enter brand &amp; product number</p>
              <p><span>02</span> Compare candidate products</p>
              <p><span>03</span> Review source documents</p>
            </div>
            <small>Similar data sheet values do not prove equivalence. Always validate on your own parts.</small>
          </div>
        </div>
      </section>

      <section id="services" className="ama-section">
        <div className="ama-container">
          <div className="ama-section-heading"><p className="ama-eyebrow">Advisory services</p><h2>Different challenges. Focused advice.</h2><p>Choose the support that fits your role and business question.</p></div>
          <div className="ama-audiences">
            {audiences.map(item => <article id={item.id} key={item.id} className="ama-audience-card">
              <span className="ama-kicker">{item.label}</span><h3>{item.title}</h3><p>{item.intro}</p>
              <ul className="ama-check-list">{item.items.map(text => <li key={text}>{text}</li>)}</ul>
              <Button href={emailLink(item.subject)} variant="outline">{item.cta}</Button>
            </article>)}
          </div>
          <div id="packages" className="ama-offer-heading"><h3>Ways to work together</h3><p>From a focused conversation to a defined project.</p></div>
          <div className="ama-offers">
            {offers.map(offer => <article key={offer.title} className="ama-offer">
              <h4>{offer.title}</h4><p>{offer.description}</p><p className="ama-deliverable"><b>What you receive</b>{offer.deliverable}</p>
              {offer.price && <p className="ama-price">{offer.price}</p>}
              <a className="ama-text-link" href={offer.href}>{offer.cta} →</a>
            </article>)}
          </div>
        </div>
      </section>

      <section id="applications" className="ama-section ama-section--tinted">
        <div className="ama-container">
          <div className="ama-section-heading"><p className="ama-eyebrow">Application library</p><h2>Explore materials by application.</h2><p>Select an area to see common bonding, sealing, insulation and thermal management applications.</p></div>
          <div className="ama-app-grid">{applications.map((item, index) => <ApplicationCard key={item.title} item={item} index={index} />)}</div>
          <p className="ama-note">Drawings are schematic. The highlighted parts show where bonding, sealing, insulating or thermal materials are typically used. Application examples are general guidance. Material selection depends on joint design, substrates, process, environment and validation.</p>
        </div>
      </section>

      <section id="materials" className="ama-section">
        <div className="ama-container ama-split">
          <div className="ama-section-heading"><p className="ama-eyebrow">Material expertise</p><h2>Start with the joint, not the chemistry.</h2><p>Evaluate materials against real requirements: load, substrate, temperature, production process, service life and cost.</p><Button href={emailLink("AMA | Material selection enquiry")} variant="outline">Ask about your material</Button></div>
          <div className="ama-materials">{materials.map(item => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section id="about" className="ama-section ama-about">
        <div className="ama-container ama-split">
          <div className="ama-section-heading"><p className="ama-eyebrow">About the founder</p><h2>Darek Swidron</h2><p className="ama-about-role">Technical-commercial advisory · Advanced materials</p><p>Over 25 years of international industrial B2B sales and business development, with a focus on adhesives, tapes and functional materials for OEMs, Tier-1s and material suppliers.</p><Button href={profile.linkedIn} variant="bright">View my LinkedIn profile</Button></div>
          <div className="ama-about-points">
            <ul className="ama-check-list">
              <li>International commercial leadership and EMEA market development</li>
              <li>Automotive, EV battery, BIW, ADAS, BESS and industrial applications</li>
              <li>Experience working with engineering, purchasing, product management and executive teams</li>
              <li>Technical-commercial evaluation of material options and supplier choices</li>
            </ul>
            <div className="ama-confidential"><strong>Confidentiality and independence</strong><p>Advice is based on general industry experience, public sources and application knowledge. Confidential employer or customer information is not provided.</p></div>
          </div>
        </div>
      </section>

      <section id="process" className="ama-section">
        <div className="ama-container">
          <div className="ama-section-heading"><p className="ama-eyebrow">How it works</p><h2>From your question to a practical plan.</h2></div>
          <div className="ama-process">
            {[
              ["Define", "Clarify the application, business question and deliverable."],
              ["Assess", "Review material options, current suppliers or market data."],
              ["Compare", "Identify trade-offs, gaps and next steps for verification."],
              ["Recommend", "Deliver priorities and a practical plan for your team."]
            ].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section id="insights" className="ama-section ama-section--tinted">
        <div className="ama-container">
          <div className="ama-section-heading"><p className="ama-eyebrow">Insights</p><h2>Technical answers to real industry questions.</h2><p>Guides to adhesives, EV batteries and material qualification.</p></div>
          <div className="ama-insights">{insights.map(item => <a key={item.slug} href={`/insights/${item.slug}/`} className="ama-insight"><h3>{item.question}</h3><p>{item.description}</p><span className="ama-text-link">Read the answer →</span></a>)}</div>
          <div className="ama-actions"><Button href="/insights/" variant="outline">All insights</Button></div>
        </div>
      </section>

      <section id="contact" className="ama-section ama-contact">
        <div className="ama-container ama-contact-grid">
          <div><p className="ama-eyebrow">Contact</p><h2>Let's discuss your material or market question.</h2><p>Tell me what you're working on, what you need to compare or which market you'd like to enter. We can agree on the right scope together.</p></div>
          <div className="ama-contact-actions"><Button href={profile.calendly} variant="bright">Book a 30-minute intro call</Button><Button href={emailLink("AMA | Introductory enquiry")} variant="inverse">Send an email</Button><a className="ama-light-link" href={profile.linkedIn}>Connect on LinkedIn →</a></div>
        </div>
      </section>
    </main>
    <footer className="ama-footer">
      <div className="ama-container ama-footer-grid">
        <div><Brand/><p>Independent advice for mobility, energy and industrial materials.</p><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
        <nav aria-label="Footer navigation"><a href="/tape-finder/">Tape Finder</a><a href="/insights/">Insights</a><a href="#services">Advisory</a><a href="#contact">Contact</a><a href="/impressum.html">Impressum</a><a href="/privacy.html">Privacy</a><button type="button" onClick={() => window.amaShowConsent && window.amaShowConsent()}>Cookie settings</button></nav>
      </div>
    </footer>
  </div>;
}
