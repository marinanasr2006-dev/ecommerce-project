import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

export default function Home() {
  const { products, loading } = useShop();
  if (loading) return <Loading />;
  return <div>
    <section className="hero-section"><div className="hero-copy"><span className="eyebrow">THE EVERYDAY EDIT · 2026</span><h1>Make room for<br/><em>good things.</em></h1><p>Considered essentials, little upgrades, and pieces that make your everyday feel a bit more special.</p><Link to="/products" className="btn-dark-pill">Explore the collection <i className="bi bi-arrow-up-right"></i></Link><div className="hero-note"><span>✳</span> Thoughtfully picked. Made for living.</div></div><div className="hero-visual"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1100&q=85" alt="Warm minimal home interior"/><div className="hero-sticker">A fresh<br/>perspective <span>✦</span></div></div></section>
    <section className="trust-row"><div><i className="bi bi-box-seam"></i><span>Free shipping over $100</span></div><div><i className="bi bi-arrow-repeat"></i><span>Easy 30-day returns</span></div><div><i className="bi bi-heart"></i><span>Picked with care</span></div></section>
    <section className="section-block"><div className="section-heading"><div><span className="eyebrow">A FEW FAVORITES</span><h2>Good things, lately.</h2></div><Link to="/products" className="text-link">Shop all products <i className="bi bi-arrow-up-right"></i></Link></div><div className="product-grid">{products.slice(0, 8).map(p => <ProductCard key={p.id} product={p}/>)}</div></section>
    <section className="editorial-banner"><div><span className="eyebrow">A NOTE TO SELF</span><h2>Less, but better.<br/><em>Always.</em></h2><p>Find the pieces you'll reach for, day after day.</p><Link to="/products" className="btn-outline-pill">Find your favorites</Link></div><div className="editorial-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85" alt="Calm neutral living space"/></div></section>
  </div>;
}
