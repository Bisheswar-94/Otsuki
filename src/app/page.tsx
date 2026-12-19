import Link from "next/link";
import { ShoeVisual } from "@/components/ShoeVisual";
import { ProductCard } from "@/components/ProductCard";
import { prisma } from "@/lib/prisma";
import { demoProducts } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: any[] = [];
  try { products = await prisma.product.findMany({ where: { active: true, featured: true }, include: { category: true }, take: 3, orderBy: { createdAt: "desc" } }); } catch {}
  if (products.length === 0) products = demoProducts.filter((product) => product.featured).slice(0, 3);
  return <main id="top">
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow"><span className="live-dot"/> FOOTWEAR / EST. 2026</p><h1>DON'T FOLLOW.<br/><em>MAKE MOVES.</em></h1><p className="hero-description">Designed for the ones who move differently. Find your next everyday essential.</p><div className="hero-cta"><Link className="button button-lime" href="/shop">EXPLORE THE COLLECTION ↗</Link><a className="text-link" href="#story">DISCOVER OTSUKI ↓</a></div></div>
      <div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><ShoeVisual/><span className="hero-index">01 / THE NEW STANDARD</span><span className="hero-side">MOVE WITH INTENT — MOVE WITH OTSUKI</span></div>
      <div className="hero-bottom"><span>BUILT FOR EVERY VERSION OF YOU.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="ticker"><div>RUN IT YOUR WAY ✳ WEAR YOUR EDGE ✳ MOVE DIFFERENT ✳ RUN IT YOUR WAY ✳ WEAR YOUR EDGE ✳</div></section>
    <section className="section collection-section" id="collections"><div className="section-heading"><div><p className="eyebrow">01 / FIND YOUR FORM</p><h2>MADE FOR<br/><em>EVERY MOVE.</em></h2></div><Link className="text-link" href="/shop">VIEW ALL CATEGORIES ↗</Link></div>
      <div className="category-grid">{[["01","SNEAKERS","/shop?category=sneakers"],["02","RUNNING","/shop?category=running"],["03","FORMAL","/shop?category=formal"],["04","BOOTS","/shop?category=boots"],["05","SANDALS","/shop?category=sandals"],["06","HEELS & FLATS","/shop?category=heels-flats"]].map(([n,name,href])=><Link href={href} className="category-tile" key={n}><span>{n} / CATEGORY</span><strong>{name}</strong><b>↗</b></Link>)}</div>
    </section>
    <section className="section featured-section"><div className="section-heading"><div><p className="eyebrow">02 / THE ROTATION</p><h2>THE LATEST<br/><em>LINE-UP.</em></h2></div><Link className="text-link" href="/shop">SHOP ALL ↗</Link></div>
      {products.length ? <div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-products"><span>OTSUKI / 001</span><p>Your next favourite pair is on its way.</p><Link href="/shop">EXPLORE THE STORE ↗</Link></div>}
    </section>
    <section className="story-section" id="story"><div className="story-number">03 / THE OTSUKI MINDSET</div><div><p className="eyebrow">NOT JUST WHAT YOU WEAR.</p><h2>IT'S HOW<br/>YOU <em>MOVE.</em></h2><p className="story-copy">From the first step to the last mile, OTSUKI brings together considered design and everyday versatility. Different paths. One mindset.</p><Link className="button button-outline" href="/shop">FIND YOUR NEXT PAIR ↗</Link></div><div className="story-stamp">O<br/>/</div></section>
  </main>;
}
