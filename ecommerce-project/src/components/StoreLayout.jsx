import { Link, NavLink, Outlet } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function StoreLayout() {
  const { user, logout, cartCount, favorites } = useShop();
  return <div className="store-shell">
    <div className="announcement">A little something good for your everyday <span>✦</span> Free shipping on orders over $100</div>
    <header className="store-nav">
      <Link to="/" className="brand">forma<span>.</span></Link>
      <nav className="main-links">
        <NavLink to="/">Home</NavLink><NavLink to="/products">Shop</NavLink>
        <a href="/products?category=beauty">Beauty</a><a href="/products?category=furniture">Home</a>
      </nav>
      <div className="nav-actions">
        <Link to="/favorites" className="nav-icon" aria-label="Favorites"><i className="bi bi-heart"></i><small>{favorites.length}</small></Link>
        <Link to="/cart" className="nav-icon" aria-label="Cart"><i className="bi bi-bag"></i><small>{cartCount}</small></Link>
        {user ? <div className="dropdown">
          <button className="account-button dropdown-toggle" data-bs-toggle="dropdown"><i className="bi bi-person-circle"></i> {user.firstName}</button>
          <ul className="dropdown-menu dropdown-menu-end"><li><Link className="dropdown-item" to="/profile">My profile</Link></li><li><button className="dropdown-item" onClick={logout}>Log out</button></li></ul>
        </div> : <Link className="account-button" to="/login"><i className="bi bi-person"></i> Sign in</Link>}
      </div>
    </header>
    <main><Outlet /></main>
    <footer className="store-footer"><div className="brand">forma<span>.</span></div><p>Thoughtful finds for everyday living.</p><div className="footer-bottom">© 2026 Forma Store · Demo frontend project</div></footer>
  </div>;
}
