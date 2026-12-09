import { useParams, Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import { useState } from "react";
import Loading from "../components/Loading";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, loading, addToCart, favorites, toggleFavorite } = useShop();
  const [image, setImage] = useState(0);
  const product = products.find(p => p.id === Number(id));
  if (loading) return <Loading />;
  if (!product) return <div className="empty-state"><h3>Product not found</h3><Link to="/products">Back to shop</Link></div>;
  const images = product.images?.length ? product.images : [product.thumbnail];
  return <div className="page-container detail-page"><div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products">Shop</Link> / {product.title}</div><div className="detail-layout"><div className="detail-gallery"><div className="detail-main-image"><img src={images[image]} alt={product.title}/></div><div className="detail-thumbs">{images.slice(0,5).map((src,i)=><button className={image===i?"active":""} key={src} onClick={()=>setImage(i)}><img src={src} alt=""/></button>)}</div></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.title}</h1><div className="detail-rating"><i className="bi bi-star-fill"></i> {product.rating} <span>· {product.stock} in stock</span></div><div className="detail-price">${Number(product.price).toFixed(2)}</div><p>{product.description}</p><div className="detail-actions"><button className="btn-dark-pill" onClick={()=>addToCart(product)}>Add to bag <i className="bi bi-bag-plus"></i></button><button className="detail-heart" onClick={()=>toggleFavorite(product)}><i className={`bi ${favorites.some(p=>p.id===product.id)?"bi-heart-fill":"bi-heart"}`}></i></button></div><div className="detail-perks"><div><i className="bi bi-truck"></i> Complimentary shipping over $100</div><div><i className="bi bi-arrow-repeat"></i> 30-day easy returns</div></div></div></div></div>;
}
