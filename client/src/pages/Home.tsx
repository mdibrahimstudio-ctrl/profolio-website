import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  MoveUpRight,
  Plus,
  X,
} from "lucide-react";
import { Link } from "wouter";
import ThemeToggle from "../components/ThemeToggle";
import { useScrollReveal } from "../hooks/useScrollReveal";

const email = "mdibrahim.studio@gmail.com";

const projects = [
  {
    number: "01",
    title: "Christmas Ornaments",
    shortTitle: "Christmas Ornaments",
    type: "PSD pack",
    description: "Ten isolated ornaments, each on its own editable Smart Object layer.",
    image: "/assets/01-ornaments-psd.jpg",
    tone: "peach",
    featured: true,
  },
  {
    number: "02",
    title: "The Firefly Forest",
    shortTitle: "The Firefly Forest",
    type: "Illustration",
    description: "A watercolour-style scene with a single hero character, print-ready.",
    image: "/assets/02-storybook.jpg",
    tone: "lavender",
    featured: true,
  },
  {
    number: "03",
    title: "VoltFit",
    shortTitle: "VoltFit",
    type: "UI kit",
    description: "Ten mobile screens for activity rings, workouts, history and goals.",
    image: "/assets/11-voltfit-ui.jpg",
    tone: "mint",
    featured: true,
  },
  {
    number: "04",
    title: "Future Energy Katana",
    shortTitle: "Future Energy Katana",
    type: "3D game prop",
    description: "A low-poly, hand-built Blender prop with PBR textures.",
    image: "/assets/03-katana.jpg",
    tone: "blue",
    featured: false,
  },
  {
    number: "05",
    title: "T-Shirt Mockup — On Model",
    shortTitle: "On-Model Mockup",
    type: "Mockup",
    description: "A true Smart Object where the design follows fabric folds and the body curve.",
    image: "/assets/04-tshirt-onmodel.jpg",
    tone: "cream",
    featured: false,
  },
  {
    number: "06",
    title: "T-Shirt Mockup — Flat Lay",
    shortTitle: "Flat-Lay Mockup",
    type: "Mockup",
    description: "A fold-fitted warp that lets you swap a design in one double-click.",
    image: "/assets/05-tshirt-flatlay.jpg",
    tone: "sand",
    featured: false,
  },
  {
    number: "07",
    title: "Ribbed Glass Christmas Icons",
    shortTitle: "Ribbed Glass Icons",
    type: "Icons",
    description: "Twenty consistent glass-style icons in EPS, SVG and PNG.",
    image: "/assets/08-ribbed-glass-icons.jpg",
    tone: "pink",
    featured: false,
  },
  {
    number: "08",
    title: "Poster Mockup — Framed",
    shortTitle: "Framed Poster Mockup",
    type: "Mockup",
    description: "One Smart Object layer for a poster that sits naturally on the wall.",
    image: "/assets/07-poster-mockup.jpg",
    tone: "blue",
    featured: false,
  },
  {
    number: "09",
    title: "Sun & Moon",
    shortTitle: "Sun & Moon",
    type: "Vector illustration",
    description: "A three-colour risograph style with sun, moon and waves.",
    image: "/assets/09-risograph.jpg",
    tone: "orange",
    featured: false,
  },
  {
    number: "10",
    title: "EMBERFALL",
    shortTitle: "EMBERFALL",
    type: "Fantasy game UI kit",
    description: "Ten game screens for the main menu, HUD, inventory and shop.",
    image: "/assets/10-emberfall-ui.jpg",
    tone: "slate",
    featured: false,
  },
  {
    number: "11",
    title: "Frosted Glass",
    shortTitle: "Frosted Glass",
    type: "Background",
    description: "A frosted glass card set over a soft purple and pink nebula glow.",
    image: "/assets/12-frosted-glass-bg.jpg",
    tone: "purple",
    featured: false,
  },
  {
    number: "12",
    title: "Glass Torus",
    shortTitle: "Glass Torus",
    type: "Background",
    description: "A single glass torus floating over a warm peach gradient.",
    image: "/assets/13-glass-torus-bg.jpg",
    tone: "peach",
    featured: false,
  },
  {
    number: "13",
    title: "Photoshop Brush Set",
    shortTitle: "Photoshop Brush Set",
    type: "Brushes",
    description: "Soft round, splatter, bristle, leaf stamp and grunge tips in .ABR.",
    image: "/assets/14-brushes.jpg",
    tone: "cream",
    featured: false,
  },
];

const categories = [
  ["01", "PSD packs", "Isolated objects as true Smart Objects, each on its own named layer."],
  ["02", "Mockups", "Flat and curved scenes with real warp data, so designs follow folds and curves."],
  ["03", "Display fonts", "Bold geometric faces for posters, packaging and social."],
  ["04", "Icon systems", "Consistent sets in flat and line styles, EPS + SVG + PNG."],
  ["05", "Graphics & backgrounds", "Grain, glow and texture backgrounds, print-ready at 300 DPI."],
  ["06", "Illustrations", "Storybook and risograph-style artwork with clean detail."],
  ["07", "Photoshop brushes", "Real .ABR brushes, built and verified brush by brush."],
  ["08", "3D game props", "Low-poly props in Blender with UVs, PBR textures and clean exports."],
];

const filters = ["All work", "PSD packs", "Illustration", "UI kit", "Mockup", "Icons", "Background"];

export default function Home() {
  const [filter, setFilter] = useState("All work");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  useScrollReveal([filter, showAll]);

  const visibleProjects = useMemo(() => {
    const filtered = filter === "All work" ? projects : projects.filter((project) => project.type === filter || project.type.includes(filter));
    return showAll || filter !== "All work" ? filtered : filtered.slice(0, 7);
  }, [filter, showAll]);

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <main className="site-shell home-page-enter">
      <header className="site-header">
        <a href="#top" className="wordmark" onClick={closeMobileNav} aria-label="Md Ibrahim home">
          <span className="wordmark-mark">M</span>
          <span>mdibrahim<span className="wordmark-dot">.</span>studio</span>
        </a>
        <nav className={`main-nav ${mobileNavOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#work" onClick={closeMobileNav}>Work <span>01</span></a>
          <a href="#about" onClick={closeMobileNav}>About <span>02</span></a>
          <a href="#categories" onClick={closeMobileNav}>What I make <span>03</span></a>
          <a className="nav-contact" href={`mailto:${email}`} onClick={closeMobileNav}>Let's talk <ArrowUpRight size={15} strokeWidth={1.8} /></a>
        </nav>
        <ThemeToggle />
        <button className="menu-toggle" aria-label={mobileNavOpen ? "Close menu" : "Open menu"} onClick={() => setMobileNavOpen((value) => !value)}>
          {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section className="hero section-pad" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> Portfolio / 2026</p>
          <h1>Design assets<br /><em>with a point</em><span className="accent-mark">.</span></h1>
          <p className="hero-description">I make layered design assets for designers — PSD packs, mockups, fonts, icons and illustrations. Clean files, considered details, ready for real work.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">See selected work <ArrowDownRight size={17} /></a>
            <a className="text-link" href={`mailto:${email}`}>Email me <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="hero-art" aria-label="The Firefly Forest illustration">
          <div className="hero-art-ring ring-one" />
          <div className="hero-art-ring ring-two" />
          <div className="hero-art-card">
            <img src="/assets/02-storybook.jpg" alt="A young explorer with a lantern in a firefly forest" />
            <span className="hero-art-caption">The Firefly Forest / 02</span>
          </div>
          <div className="hero-art-note"><span>Selected<br />work</span><MoveUpRight size={19} /></div>
          <div className="hero-art-star">✳</div>
        </div>
        <div className="hero-bottomline">
          <span>Based in Bangladesh</span>
          <span>Working worldwide <span className="arrow-scroll">↘</span></span>
        </div>
      </section>

      <section className="marquee scroll-reveal" data-reveal aria-label="Portfolio specialties">
        <div className="marquee-track"><span>Built by hand</span><i>✳</i><span>Made to be used</span><i>✳</i><span>Files that make sense</span><i>✳</i><span>Built by hand</span><i>✳</i><span>Made to be used</span><i>✳</i></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-heading scroll-reveal" data-reveal>
          <div><p className="eyebrow">01 / Selected work</p><h2>Things I’ve<br /><em>made lately.</em></h2></div>
          <p className="section-intro">Thirteen pieces from my current work — the kind of assets I sell on Creative Market. Open, edit, and make them yours.</p>
        </div>
        <div className="filter-row scroll-reveal" data-reveal role="tablist" aria-label="Filter selected work">
          {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => { setFilter(item); setShowAll(true); }} role="tab" aria-selected={filter === item}>{item}</button>)}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <Link href={`/product/${project.number}`} className="project-link" key={project.number}>
              <article className={`project-card scroll-reveal ${project.featured ? "featured" : ""} tone-${project.tone}`} data-reveal>
                <div className="project-image-wrap">
                  <span className="project-number">{project.number}</span>
                  <img src={project.image} alt={`${project.title} — ${project.type}`} className="project-image" loading={index > 2 ? "lazy" : "eager"} />
                  <span className="project-arrow"><ArrowUpRight size={18} /></span>
                </div>
                <div className="project-meta"><div><p className="project-type">{project.type}</p><h3>{project.shortTitle}</h3></div><p className="project-description">{project.description}</p></div>
              </article>
            </Link>
          ))}
        </div>
        {filter === "All work" && !showAll && <button className="load-more" onClick={() => setShowAll(true)}>View all 13 pieces <Plus size={16} /></button>}
      </section>

      <section className="about section-pad scroll-reveal" data-reveal id="about">
        <div className="about-label"><p className="eyebrow">02 / About</p><div className="vertical-rule" /><p className="side-note">A designer building<br />for other designers.</p></div>
        <div className="about-main"><h2>Good assets get<br /><em>out of the way.</em></h2><p className="about-lead">I’m Md Ibrahim, a graphic designer from Bangladesh. I build design assets the way I would want to buy them: <strong>clean, organised, and honest about what each file can do.</strong></p><p>Every pack is made by hand and checked before it ships — layers named, files organised, and the limits of each file stated plainly. This portfolio shows the work behind my Creative Market shop.</p><a className="text-link" href={`mailto:${email}`}>More questions? Email me <ArrowUpRight size={16} /></a></div>
        <div className="about-details"><div><span>Based in</span><strong>Bangladesh</strong></div><div><span>Focus</span><strong>PSD packs, mockups,<br />fonts, icons, illustrations</strong></div><div><span>Working method</span><strong>Clean layers, named files,<br />honest file notes</strong></div></div>
      </section>

      <section className="categories section-pad" id="categories">
        <div className="section-heading categories-heading scroll-reveal" data-reveal><div><p className="eyebrow">03 / What I make</p><h2>Eight ways to<br /><em>start something.</em></h2></div><p className="section-intro">Different formats, same approach: built by hand, checked properly, ready to use.</p></div>
        <div className="category-list">{categories.map(([number, title, description]) => <article className="category-item scroll-reveal" data-reveal key={number}><span className="category-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight size={19} className="category-arrow" /></article>)}</div>
      </section>

      <section className="contact section-pad scroll-reveal" data-reveal id="contact">
        <div className="contact-top"><p className="eyebrow">04 / Get in touch</p><p>Licensing / Custom work / A good idea</p></div>
        <div className="contact-content"><h2>Have a project<br /><em>in mind?</em></h2><a className="contact-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={31} strokeWidth={1.5} /></a></div>
        <div className="contact-bottom"><span>Let’s make something useful.</span><a href="#top">Back to top <ChevronDown size={15} className="rotate-up" /></a></div>
      </section>

      <footer className="site-footer"><a href="#top" className="wordmark"><span className="wordmark-mark">M</span><span>mdibrahim<span className="wordmark-dot">.</span>studio</span></a><span>© 2026 Md Ibrahim</span><a href={`mailto:${email}`}>Email <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
