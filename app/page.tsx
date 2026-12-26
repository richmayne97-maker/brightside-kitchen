"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";

const products = [
  { slug:"ultimate-chicken-cookbook", title:"The Ultimate Chicken Cookbook", subtitle:"A collection of much-loved chicken favourites, from comforting classics to bold international flavours.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1604908176997-125f25cc6f3d", recipes:30, pages:90, price:12, note:"A dedicated collection of chicken recipes." },
  { slug:"ultimate-steak-cookbook", title:"The Ultimate Steak Cookbook", subtitle:"Steak recipes, cooking inspiration and flavourful ideas for making every cut count.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1546833999-b9f581a1996d", recipes:30, pages:86, price:12, note:"A dedicated collection for steak lovers." },
  { slug:"ultimate-pasta-noodles-cookbook", title:"The Ultimate Pasta & Noodles Cookbook", subtitle:"Comforting pasta plates and satisfying noodle dishes inspired by kitchens around the world.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1551183053-bf91a1d81141", recipes:30, pages:87, price:12, note:"A collection of pasta and noodle favourites." },
  { slug:"ultimate-desserts-cookbook", title:"The Ultimate Desserts Cookbook", subtitle:"A sweet collection of desserts for everyday treats, celebrations and everything in between.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1488477181946-6428a0291777", recipes:30, pages:152, price:15, note:"A dedicated collection of dessert recipes." },
  { slug:"ultimate-breakfast-brunch-cookbook", title:"The Ultimate Breakfast & Brunch Cookbook", subtitle:"A delicious start to the day, from relaxed breakfasts to generous brunch favourites.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1533089860892-a7c6f0a88666", recipes:30, pages:109, price:12, note:"A collection of breakfast and brunch recipes." },
  { slug:"ultimate-fruit-blends-shakes-cookbook", title:"The Ultimate Fruit Blends & Shakes Cookbook", subtitle:"Refreshing fruit blends, smoothies and shakes for bright, flavourful moments.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1505252585461-04db1eb84625", recipes:30, pages:80, price:12, note:"A dedicated collection of fruit blends and shakes." },
  { slug:"ultimate-pizza-cookbook", title:"The Ultimate Pizza Cookbook", subtitle:"From familiar favourites to creative combinations, explore the joy of homemade pizza.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1579751626657-72bc17010498", recipes:30, pages:90, price:12, note:"A collection of pizza recipes." },
  { slug:"ultimate-seafood-cookbook", title:"The Ultimate Seafood Cookbook", subtitle:"A flavourful collection celebrating fish, prawns, shellfish and seafood dishes inspired by kitchens around the world.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1519708227418-c8fd9a32b7a2", recipes:30, pages:82, price:12, note:"A dedicated collection of seafood recipes." },
  { slug:"ultimate-sushi-rolls-cookbook", title:"The Ultimate Sushi & Rolls Cookbook", subtitle:"A celebration of sushi and rolls, from classic Japanese favourites to creative, modern and vegetarian ideas.", category:"THE BRIGHTSIDE COLLECTION", image:"photo-1579871494447-9811cf80d66c", recipes:30, pages:50, price:9, note:"A dedicated collection of sushi and rolls recipes." },
  { slug:"ultimate-high-protein-cookbook", title:"The Ultimate High-Protein Cookbook", subtitle:"60 international protein-rich recipes: 30 regular favourites and 30 fully vegan meals.", category:"THE BRIGHTSIDE COLLECTION", count:"60 RECIPES · 30 REGULAR + 30 VEGAN", image:"photo-1547592180-85f173990554", recipes:60, pages:134, price:14, note:"60 recipes for regular and fully vegan cooking." },
];

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=85`;

function ProductCard({ product, index }: { product: typeof products[number]; index: number }) {
  return <article className="guide">
    <Link className="guide-photo product-photo" href={`/cookbooks/${product.slug}`}>
      <Image src={photo(product.image)} alt={product.title} fill sizes="(max-width:700px) 100vw, 33vw" className="cover" />
      <span className="tag">{product.category}</span>
      <span className="guide-number">{String(index + 1).padStart(2,"0")}</span>
    </Link>
    <div className="meta"><span>{product.recipes} RECIPES · {product.pages} ILLUSTRATED PAGES</span><span>BRIGHTSIDE KITCHEN</span></div>
    <h3><Link href={`/cookbooks/${product.slug}`}>{product.title}</Link></h3>
    <p>{product.subtitle}</p>
    <div className="buy"><strong>${product.price}</strong><Link href={`/cookbooks/${product.slug}`}>VIEW COOKBOOK <ArrowRight size={14}/></Link></div>
  </article>;
}

export default function Home() {
  return <main>
    <div className="announcement">A GOOD MEAL BEGINS WITH A LITTLE INSPIRATION <span>✳</span> EXPLORE ALL TEN COOKBOOKS</div>
    <header className="header">
      <Link className="logo" href="/"><b>brightside<span>.</span></b><small>K I T C H E N</small></Link>
      <nav><a href="#cookbooks">Cookbooks</a><a href="#about">Our philosophy</a></nav>
      <a className="header-link" href="#cookbooks">EXPLORE COOKBOOKS <ArrowRight size={15}/></a>
      <a className="mobile-menu" href="#cookbooks" aria-label="Explore cookbooks">MENU</a>
    </header>
    <section className="hero">
      <div className="hero-photo"><Image src={photo("photo-1498837167922-ddd27525d352")} alt="A beautifully prepared spread of fresh food" fill priority sizes="100vw" className="cover"/></div>
      <div className="shade"/>
      <div className="hero-copy"><p className="kicker">— THE JOY OF COOKING, COLLECTED</p><h1>Make room<br/>for <em>something</em><br/>delicious.</h1><p>Ten thoughtfully curated digital cookbooks.<br/>Recipes and inspiration from kitchens around the world.</p><a className="light-btn" href="#cookbooks">EXPLORE THE COLLECTION <ArrowRight size={16}/></a></div>
      <div className="hero-note">GOOD FOOD<br/>GOOD MOOD<br/>GOOD COMPANY</div>
    </section>
    <section className="intro" id="about"><p className="eyebrow">MADE FOR THE CURIOUS COOK</p><h2>The best recipes do more than feed us.<br/><em>They bring us together.</em></h2><p>Brightside Kitchen is a growing library of flavour-led digital cookbooks inspired by kitchens around the world. From everyday favourites to dedicated collections, each guide is made to cook from, return to and share.</p></section>
    <section className="section guides" id="cookbooks">
      <div className="topline"><span>01 / THE COOKBOOK COLLECTION</span><span>10 DIGITAL COOKBOOKS ✳</span></div>
      <div className="heading"><p className="eyebrow">THE BRIGHTSIDE KITCHEN LIBRARY</p><h2>Find your next favourite.</h2><p>Explore all ten Brightside Kitchen cookbook collections, each with its own flavour, focus and inspiration.</p></div>
      <div className="guide-grid">{products.map((p,i)=><ProductCard key={p.slug} product={p} index={i}/>)}</div>
    </section>
    <section className="bundle-section" id="complete-bundle">
      <div className="bundle-inner">
        <p className="eyebrow">THE COMPLETE BRIGHTSIDE KITCHEN LIBRARY</p>
        <p className="bundle-overline">ONE COLLECTION. ALL TEN COOKBOOKS.</p>
        <h2>Bring the whole<br/><em>table together.</em></h2>
        <p className="bundle-description">Get every Brightside Kitchen cookbook in one complete digital collection — from chicken and steak to sushi, desserts and our high-protein guide.</p>
        <div className="bundle-includes">
          <span>01 · CHICKEN</span><span>02 · STEAK</span><span>03 · PASTA & NOODLES</span><span>04 · DESSERTS</span><span>05 · BREAKFAST & BRUNCH</span><span>06 · FRUIT BLENDS & SHAKES</span><span>07 · PIZZA</span><span>08 · SEAFOOD</span><span>09 · SUSHI & ROLLS</span><span>10 · HIGH-PROTEIN</span>
        </div>
        <div className="bundle-price-panel">
          <div><span className="bundle-label">INDIVIDUAL TOTAL</span><strong className="bundle-was">$122</strong></div>
          <div className="bundle-divider"></div>
          <div><span className="bundle-label">BUNDLE PRICE</span><strong className="bundle-now">$89</strong></div>
          <div className="bundle-saving">SAVE $33 · 27% OFF</div>
        </div>
        <a className="bundle-button" href="#cookbooks">EXPLORE ALL TEN COOKBOOKS <ArrowRight size={16}/></a>
        <p className="bundle-footnote">All ten digital cookbooks · $33 less than buying individually</p>
      </div>
    </section>
    <section className="newsletter" id="contact"><div className="flower">✳</div><p className="eyebrow">A LITTLE SOMETHING IN YOUR INBOX</p><h2>Good things are<br/><em>on the menu.</em></h2><p>Questions about a cookbook or want to hear about new releases?</p><a className="dark-btn" href="#cookbooks">EXPLORE THE COOKBOOKS <ArrowRight size={15}/></a><small>NO SPAM. JUST THE GOOD STUFF.</small></section>
    <footer><div className="footer-top"><Link className="logo" href="/"><b>brightside<span>.</span></b><small>K I T C H E N</small></Link><p>Good food, thoughtfully collected.</p><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BRIGHTSIDE KITCHEN</span><span>10 COOKBOOK COLLECTIONS</span><a href="#">BACK TO TOP ↑</a></div></footer>
  </main>;
}
