"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDownRight, Instagram, Mail } from "lucide-react";

const products = [
  { slug: "marry-me-chicken", title: "Marry Me Chicken", subtitle: "The creamy, comforting dinner everyone wants to make again.", category: "THE TREND EDIT", count: "1 SIGNATURE RECIPE", image: "photo-1604908176997-125f25cc6f3d", note: "A complete signature recipe guide." },
  { slug: "chilli-crisp-noodles", title: "Chilli Crisp Noodles", subtitle: "A bold, savoury noodle bowl with a satisfying chilli crunch.", category: "THE TREND EDIT", count: "1 SIGNATURE RECIPE", image: "photo-1569718212165-3a8278d5f624", note: "A complete signature recipe guide." },
  { slug: "overnight-oats", title: "Overnight Oats", subtitle: "A make-ahead breakfast, with six delicious ways to make it your own.", category: "THE TREND EDIT", count: "7 RECIPES & VARIATIONS", image: "photo-1490645935967-10de6ba17061", note: "One foundational recipe plus six flavour variations." },
  { slug: "hot-honey-chicken", title: "Hot Honey Chicken", subtitle: "Crispy, sweet, spicy and made for a seriously good meal.", category: "THE TREND EDIT", count: "1 SIGNATURE RECIPE", image: "photo-1626082927389-6cd097cada6a", note: "A complete signature recipe guide." },
  { slug: "dubai-style-chocolate", title: "Dubai-Style Chocolate", subtitle: "A decadent chocolate creation with pistachio and crisp pastry layers.", category: "THE TREND EDIT", count: "1 SIGNATURE RECIPE", image: "photo-1606313564200-e75d5e30476c", note: "A complete signature recipe guide." },
  { slug: "japanese-cheesecake", title: "Japanese Cheesecake", subtitle: "A delicate, cloud-soft cheesecake with a beautifully light finish.", category: "THE TREND EDIT", count: "1 SIGNATURE RECIPE", image: "photo-1533134242443-d4fd215305ad", note: "A complete signature recipe guide." },
  { slug: "west-african-rice-jollof", title: "West African Rice & Jollof Collection", subtitle: "Eight much-loved rice dishes celebrating the flavour and variety of West African cooking.", category: "THE WEST AFRICAN COLLECTION", count: "8 RECIPES", image: "photo-1512058564366-18510be2db19", note: "Eight recipes from Ghana, Nigeria, Senegal and The Gambia." },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=85`;

function ProductCard({ product, index }: { product: typeof products[number]; index: number }) {
  return <article className="guide">
    <Link className="guide-photo product-photo" href={`/cookbooks/${product.slug}`}>
      <Image src={photo(product.image)} alt={product.title} fill sizes="(max-width:700px) 100vw, 33vw" className="cover" />
      <span className="tag">{product.category}</span>
      <span className="guide-number">0{index + 1}</span>
    </Link>
    <div className="meta"><span>{product.count}</span><span>DIGITAL COOKBOOK</span></div>
    <h3><Link href={`/cookbooks/${product.slug}`}>{product.title}</Link></h3>
    <p>{product.subtitle}</p>
    <div className="buy"><strong>Digital guide</strong><Link href={`/cookbooks/${product.slug}`}>VIEW COOKBOOK <ArrowRight size={14}/></Link></div>
  </article>;
}

export default function Home() {
  return <main>
    <div className="announcement">A GOOD MEAL BEGINS WITH A LITTLE INSPIRATION <span>✳</span> EXPLORE THE COLLECTION</div>
    <header className="header">
      <Link className="logo" href="/"><b>brightside<span>.</span></b><small>K I T C H E N</small></Link>
      <nav><a href="#collections">Collections</a><a href="#trend-edit">The Trend Edit</a><a href="#west-african">West African</a><a href="#about">Our philosophy</a></nav>
      <a className="header-link" href="#cookbooks">EXPLORE COOKBOOKS <ArrowDownRight size={15}/></a>
      <a className="mobile-menu" href="#cookbooks" aria-label="Explore cookbooks">MENU</a>
    </header>

    <section className="hero">
      <div className="hero-photo"><Image src={photo("photo-1498837167922-ddd27525d352")} alt="A beautifully prepared spread of fresh food" fill priority sizes="100vw" className="cover"/></div>
      <div className="shade"/>
      <div className="hero-copy"><p className="kicker">— THE JOY OF COOKING, COLLECTED</p><h1>Make room<br/>for <em>something</em><br/>delicious.</h1><p>Thoughtful recipes. Beautifully made digital cookbooks.<br/>A little inspiration for your everyday table.</p><a className="light-btn" href="#cookbooks">EXPLORE THE COOKBOOKS <ArrowRight size={16}/></a></div>
      <div className="hero-note">GOOD FOOD<br/>GOOD MOOD<br/>GOOD COMPANY</div>
    </section>

    <section className="intro" id="about"><p className="eyebrow">MADE FOR THE CURIOUS COOK</p><h2>The best recipes do more than feed us.<br/><em>They bring us together.</em></h2><p>Brightside Kitchen is a growing library of considered, flavour-led digital cookbooks inspired by kitchens around the world. Made to cook from, return to and share.</p></section>

    <section className="section" id="collections"><div className="topline"><span>01 / FIND YOUR FLAVOUR</span><span>EXPLORE OUR COLLECTIONS ↘</span></div><div className="heading"><p className="eyebrow">A WORLD OF GOOD THINGS</p><h2>Two collections. A world of flavour.</h2><p>Explore the recipes making waves now, then travel into the rich rice traditions of West Africa.</p></div>
      <div className="collections collection-feature-grid">
        <a className="collection" href="#trend-edit"><div className="collection-photo"><Image src={photo("photo-1547592180-85f173990554")} alt="A colourful selection of international food" fill sizes="(max-width:700px) 100vw, 50vw" className="cover"/><span className="tag">SIX INDIVIDUAL GUIDES</span><span className="photo-arrow"><ArrowDownRight/></span></div><div className="meta"><span>01 / THE TREND EDIT</span><span>DISCOVER →</span></div><h3>The Trend Edit</h3><p>Six individual recipe guides inspired by much-loved dishes and food trends.</p></a>
        <a className="collection" href="#west-african"><div className="collection-photo"><Image src={photo("photo-1512058564366-18510be2db19")} alt="West African rice dishes" fill sizes="(max-width:700px) 100vw, 50vw" className="cover"/><span className="tag">EIGHT RECIPES</span><span className="photo-arrow"><ArrowDownRight/></span></div><div className="meta"><span>02 / THE WEST AFRICAN COLLECTION</span><span>DISCOVER →</span></div><h3>West African Rice & Jollof</h3><p>A dedicated collection celebrating eight rice dishes from across West Africa.</p></a>
      </div>
    </section>

    <section className="section trending" id="trend-edit"><div className="topline"><span>02 / THE TREND EDIT</span><span>SIX INDIVIDUAL DIGITAL GUIDES ↗</span></div><div className="heading"><p className="eyebrow">THE BRIGHTSIDE TREND EDIT</p><h2>On everyone’s recipe radar.</h2><p>Six focused recipe guides, each built around a dish worth learning, making and sharing.</p></div><div className="guide-grid">{products.slice(0,6).map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div></section>

    <section className="manifesto"><div className="manifesto-photo"><Image src={photo("photo-1547592180-85f173990554")} alt="A freshly prepared meal" fill sizes="50vw" className="cover"/></div><div className="manifesto-copy"><p className="eyebrow">A BRIGHTSIDE WAY OF COOKING</p><h2>Less scrolling.<br/><em>More savouring.</em></h2><p>We believe a recipe should feel like an invitation, not another thing on your to-do list. Every Brightside Kitchen guide is designed to make choosing, preparing and sharing good food feel wonderfully simple.</p><a href="#cookbooks">FIND YOUR NEXT FAVOURITE <ArrowRight size={15}/></a><span className="watermark">B.</span></div></section>

    <section className="section guides african-guides" id="west-african"><div className="topline"><span>03 / THE WEST AFRICAN COLLECTION</span><span>EIGHT RECIPES ✳</span></div><div className="heading"><p className="eyebrow">A CELEBRATION OF WEST AFRICAN RICE</p><h2>One collection. Eight iconic dishes.</h2><p>From party jollof to comforting everyday favourites, explore a delicious cross-section of West African rice cooking.</p></div><div className="guide-grid west-african-grid"><ProductCard product={products[6]} index={7}/></div><p className="footnote">THE COLLECTION INCLUDES GHANAIAN, NIGERIAN, SENEGALESE AND GAMBIAN RECIPES.</p></section>

    <section className="section guides" id="cookbooks"><div className="topline"><span>04 / THE COOKBOOK SHELF</span><span>SEVEN DIGITAL GUIDES ✳</span></div><div className="heading"><p className="eyebrow">THE BRIGHTSIDE KITCHEN LIBRARY</p><h2>Find something delicious.</h2><p>Explore all seven finished digital cookbooks. Each product page gives you a closer look at what is inside.</p></div><div className="guide-grid">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div><p className="footnote">DIGITAL COOKBOOK CHECKOUT LINKS WILL BE ADDED AS EACH PAYHIP PRODUCT IS SET UP.</p></section>

    <section className="newsletter" id="contact"><div className="flower">✳</div><p className="eyebrow">A LITTLE SOMETHING IN YOUR INBOX</p><h2>Good things are<br/><em>on the menu.</em></h2><p>Questions about a cookbook or want to hear about new releases?</p><a className="dark-btn" href="mailto:hello@brightsidekitchen.com?subject=Brightside%20Kitchen%20enquiry">SAY HELLO <Mail size={15}/></a><small>NO SPAM. JUST THE GOOD STUFF.</small></section>
    <footer><div className="footer-top"><Link className="logo" href="/"><b>brightside<span>.</span></b><small>K I T C H E N</small></Link><p>Good food, thoughtfully collected.</p><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BRIGHTSIDE KITCHEN</span><span>A BRIGHTSIDE FOOD BRAND</span><a href="#">BACK TO TOP ↑</a></div></footer>
  </main>;
}
