import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pause, Play, RotateCw } from "lucide-react";
import { Link, useRoute } from "wouter";
import ThemeToggle from "../components/ThemeToggle";
import { useScrollReveal } from "../hooks/useScrollReveal";

const products = [
  { id: "01", title: "Christmas Ornaments", type: "PSD pack", image: "/assets/01-ornaments-psd.jpg", summary: "Ten isolated ornaments, each on its own editable Smart Object layer.", made: "Each ornament is isolated, named and packed as a true Smart Object so a designer can change colour, scale and texture without rebuilding the scene.", tools: "Photoshop / Smart Objects", accent: "peach" },
  { id: "02", title: "The Firefly Forest", type: "Illustration", image: "/assets/02-storybook.jpg", summary: "A watercolour-style scene with a single hero character, print-ready.", made: "The illustration starts with a loose composition, then the character, light source and paper texture are layered into one print-ready scene.", tools: "Procreate / Photoshop", accent: "lavender" },
  { id: "03", title: "VoltFit", type: "UI kit", image: "/assets/11-voltfit-ui.jpg", summary: "Ten mobile screens for activity rings, workouts, history and goals.", made: "A small set of reusable components makes every screen feel related, from the activity ring to the workout cards and goal states.", tools: "Figma / Components", accent: "mint" },
  { id: "04", title: "Future Energy Katana", type: "3D game prop", image: "/assets/03-katana.jpg", summary: "A low-poly, hand-built Blender prop with PBR textures.", made: "The prop moves from a simple low-poly blockout to a UV-ready model, then gets its cyan blade glow and PBR material pass.", tools: "Blender / PBR textures", accent: "blue" },
  { id: "05", title: "T-Shirt Mockup — On Model", type: "Mockup", image: "/assets/04-tshirt-onmodel.jpg", summary: "A true Smart Object where the design follows fabric folds and the body curve.", made: "A clean base photo is paired with displacement and warp data so a new design follows the fabric naturally in one click.", tools: "Photoshop / Warp data", accent: "cream" },
  { id: "06", title: "T-Shirt Mockup — Flat Lay", type: "Mockup", image: "/assets/05-tshirt-flatlay.jpg", summary: "A fold-fitted warp that lets you swap a design in one double-click.", made: "The flat lay is separated into editable zones, then the fabric folds are mapped over the design for a believable final preview.", tools: "Photoshop / Smart Objects", accent: "sand" },
  { id: "07", title: "Ribbed Glass Christmas Icons", type: "Icons", image: "/assets/08-ribbed-glass-icons.jpg", summary: "Twenty consistent glass-style icons in EPS, SVG and PNG.", made: "One visual language is built from a few repeatable shapes, highlights and ribbed edges, then exported across three formats.", tools: "Illustrator / SVG system", accent: "pink" },
  { id: "08", title: "Poster Mockup — Framed", type: "Mockup", image: "/assets/07-poster-mockup.jpg", summary: "One Smart Object layer for a poster that sits naturally on the wall.", made: "The frame, wall light and perspective are separated first. The artwork layer then snaps into place with a single Smart Object.", tools: "Photoshop / Perspective", accent: "blue" },
  { id: "09", title: "Sun & Moon", type: "Vector illustration", image: "/assets/09-risograph.jpg", summary: "A three-colour risograph style with sun, moon and waves.", made: "The scene is reduced to three intentional inks, with misregistration and grain added after the vector shapes are locked.", tools: "Illustrator / Risograph", accent: "orange" },
  { id: "10", title: "EMBERFALL", type: "Fantasy game UI kit", image: "/assets/10-emberfall-ui.jpg", summary: "Ten game screens for the main menu, HUD, inventory and shop.", made: "A frame system keeps the game screens consistent while the inventory, HUD and shop each get their own information hierarchy.", tools: "Figma / UI system", accent: "slate" },
  { id: "11", title: "Frosted Glass", type: "Background", image: "/assets/12-frosted-glass-bg.jpg", summary: "A frosted glass card set over a soft purple and pink nebula glow.", made: "The background is built in layers: nebula colour, glass blur, border light and a final soft grain pass for depth.", tools: "Photoshop / Compositing", accent: "purple" },
  { id: "12", title: "Glass Torus", type: "Background", image: "/assets/13-glass-torus-bg.jpg", summary: "A single glass torus floating over a warm peach gradient.", made: "A simple 3D form catches the peach light from multiple angles, then gets a clean glass pass and a soft contact shadow.", tools: "Blender / Glass shader", accent: "peach" },
  { id: "13", title: "Photoshop Brush Set", type: "Brushes", image: "/assets/14-brushes.jpg", summary: "Soft round, splatter, bristle, leaf stamp and grunge tips in .ABR.", made: "Each mark is tested at multiple sizes, cleaned, named and grouped before being exported as a verified Photoshop brush set.", tools: "Photoshop / .ABR", accent: "cream" },
];

const stages = [
  { label: "Blockout", kicker: "01 / Structure", text: "The first pass is about shape, composition and proportion. Nothing decorative yet." },
  { label: "Build layers", kicker: "02 / System", text: "The useful parts are separated into named layers, components or editable objects." },
  { label: "Add detail", kicker: "03 / Finish", text: "Texture, light and small decisions make the asset feel intentional without making it hard to use." },
  { label: "Ready to use", kicker: "04 / Delivery", text: "The final file is checked, organised and exported in the formats the work calls for." },
];

export default function ProductPage() {
  const [, params] = useRoute("/product/:id");
  const product = useMemo(() => products.find((item) => item.id === params?.id) ?? products[0], [params?.id]);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(true);
  useScrollReveal([product.id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setStage((value) => (value + 1) % stages.length), 3100);
    return () => window.clearInterval(timer);
  }, [playing]);

  const goStage = (next: number) => {
    setPlaying(false);
    setStage(Math.max(0, Math.min(stages.length - 1, next)));
  };

  return (
    <main className="product-page product-page-enter">
      <header className="product-header">
        <Link href="/" className="wordmark"><span className="wordmark-mark">M</span><span>mdibrahim<span className="wordmark-dot">.</span>studio</span></Link>
        <ThemeToggle />
        <Link href="/#work" className="back-link"><ArrowLeft size={15} /> Back to work</Link>
      </header>

      <section className="product-hero section-pad">
        <div className="product-breadcrumb"><span>{product.id}</span><i>/</i><span>{product.type}</span></div>
        <div className="product-title-wrap"><div><h1>{product.title}</h1><p>{product.summary}</p></div><a href="mailto:mdibrahim.studio@gmail.com" className="product-contact">Ask about this work <ArrowUpRight size={17} /></a></div>
      </section>

      <section className={`making-lab section-pad accent-${product.accent}`}>
        <div className="lab-topline"><div><p className="eyebrow"><span className="eyebrow-dot" /> Making of / Interactive view</p><p className="lab-note">Drag the timeline or let it play to see the build.</p></div><button className="play-toggle" onClick={() => setPlaying((value) => !value)}>{playing ? <Pause size={15} /> : <Play size={15} />} {playing ? "Pause" : "Play animation"}</button></div>
        <div className="lab-layout">
          <div className="stage-viewport">
            <div className={`stage-canvas stage-${stage}`}>
              <div className="stage-grid" />
              <div className="stage-orbit orbit-a" />
              <div className="stage-orbit orbit-b" />
              <div className="stage-shadow" />
              <div className="stage-object stage-object-back"><span>{product.id}</span></div>
              <div className="stage-object stage-object-mid"><span>{product.type}</span></div>
              <div className="stage-object stage-object-main"><img src={product.image} alt={`${product.title} making preview`} /><span className="stage-scanline" /></div>
              <div className="stage-pins"><span /><span /><span /></div>
              <div className="stage-label label-top">{stage === 0 ? "wireframe" : stage === 1 ? "layers" : stage === 2 ? "details" : "final export"}</div>
              <div className="stage-label label-bottom">{product.tools}</div>
            </div>
            <div className="stage-caption"><span>Build stage {String(stage + 1).padStart(2, "0")}</span><strong>{stages[stage].label}</strong><span className="caption-status"><span className="status-dot" /> {playing ? "Auto playing" : "Manual view"}</span></div>
          </div>
          <aside className="stage-copy"><p className="eyebrow">{stages[stage].kicker}</p><h2>{stages[stage].label}<br /><em>the useful part.</em></h2><p>{stages[stage].text}</p><div className="stage-progress"><div className="progress-track"><span style={{ width: `${((stage + 1) / stages.length) * 100}%` }} /></div><div><span>0{stage + 1}</span><span>0{stages.length}</span></div></div></aside>
        </div>
        <div className="timeline" role="tablist" aria-label="Product making stages">
          {stages.map((item, index) => <button key={item.label} className={index === stage ? "active" : ""} onClick={() => goStage(index)} role="tab" aria-selected={index === stage}><span className="timeline-number">0{index + 1}</span><span>{item.label}</span>{index < stage ? <Check size={14} /> : index === stage ? <RotateCw size={14} /> : null}</button>)}
        </div>
      </section>

      <section className="product-details section-pad scroll-reveal" data-reveal><div className="product-detail-block"><p className="eyebrow">The brief</p><h2>Made to be<br /><em>opened, not admired.</em></h2></div><div className="product-detail-block detail-text"><p>{product.made}</p><div className="detail-facts"><div><span>Format</span><strong>{product.type}</strong></div><div><span>Built with</span><strong>{product.tools}</strong></div><div><span>Availability</span><strong>Ready to license</strong></div></div><a href="mailto:mdibrahim.studio@gmail.com" className="button button-dark">Talk about a custom version <ArrowRight size={17} /></a></div></section>

      <section className="next-project section-pad scroll-reveal" data-reveal><p className="eyebrow">Keep looking</p><div className="next-project-row"><Link href={`/product/${product.id === "13" ? "01" : String(Number(product.id) + 1).padStart(2, "0")}`}><span>Next product</span><strong>{products.find((item) => item.id === (product.id === "13" ? "01" : String(Number(product.id) + 1).padStart(2, "0")))?.title}</strong><ArrowRight size={22} /></Link><Link href="/#work" className="all-work-link">All work <ArrowUpRight size={16} /></Link></div></section>

      <footer className="site-footer"><Link href="/" className="wordmark"><span className="wordmark-mark">M</span><span>mdibrahim<span className="wordmark-dot">.</span>studio</span></Link><span>© 2026 Md Ibrahim</span><a href="mailto:mdibrahim.studio@gmail.com">Email <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
