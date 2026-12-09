import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useShop } from "../context/ShopContext";

export default function AdminLayout() {
  const { user, logout } = useShop();
  const navigate = useNavigate();
  function signOut() { logout(); navigate("/admin/login"); }
  return <div className="admin-layout">
    <aside className="admin-sidebar">
      <div className="admin-brand"><span className="brand-mark">f.</span><div>forma<span>ADMIN</span></div></div>
      <div className="side-label">WORKSPACE</div>
      <NavLink end to="/admin"><i className="bi bi-grid-1x2"></i> Overview</NavLink>
      <NavLink to="/admin/products"><i className="bi bi-box-seam"></i> Products</NavLink>
      <NavLink to="/admin/carts"><i className="bi bi-bag-check"></i> Carts</NavLink>
      <NavLink to="/admin/users"><i className="bi bi-people"></i> Users</NavLink>
      <div className="sidebar-bottom"><div className="admin-user"><div className="avatar">SA</div><div><b>{user?.firstName || "Admin"}</b><small>Administrator</small></div></div><button onClick={signOut}><i className="bi bi-box-arrow-left"></i> Sign out</button><NavLink to="/"><i className="bi bi-shop"></i> View storefront</NavLink></div>
    </aside>
    <section className="admin-main"><header className="admin-topbar"><span>Store management</span><span className="admin-top-user"><i className="bi bi-shield-check"></i> Admin workspace</span></header><div className="admin-content"><Outlet /></div></section>
  </div>;
}
