import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
export default function Favorites() {
  const { favorites } = useShop();
  return <div className="page-container"><div className="page-intro compact"><span className="eyebrow">SAVED FOR LATER</span><h1>Your <em>favorites.</em></h1><p>The things that caught your eye.</p></div>{favorites.length?<div className="product-grid">{favorites.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><i className="bi bi-heart"></i><h3>No favorites just yet.</h3><p>Tap the heart on anything you like.</p><Link to="/products" className="btn-dark-pill">Explore products</Link></div>}</div>;
}
