import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const liked = favorites.some(item => item.id === product.id);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/products/${product.id}`}><img src={product.thumbnail || product.images?.[0]} alt={product.title} /></Link>
      <button className={`favorite-button ${liked ? "liked" : ""}`} onClick={() => toggleFavorite(product)} aria-label="Toggle favorite"><i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`}></i></button>
      {product.discountPercentage > 10 && <span className="sale-tag">-{Math.round(product.discountPercentage)}%</span>}
    </div>
    <div className="product-info"><div className="product-category">{product.category}</div><Link className="product-title" to={`/products/${product.id}`}>{product.title}</Link>
      <div className="product-card-bottom"><strong>${Number(product.price).toFixed(2)}</strong><button onClick={() => addToCart(product)} title="Add to cart"><i className="bi bi-plus-lg"></i></button></div>
    </div>
  </article>;
}
