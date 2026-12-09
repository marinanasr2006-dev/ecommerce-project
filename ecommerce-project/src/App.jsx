import { Navigate, Route, Routes } from "react-router-dom";
import { useShop } from "./context/ShopContext";
import StoreLayout from "./components/StoreLayout";
import AdminLayout from "./components/AdminLayout";
import { CustomerRoute, AdminRoute } from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Profile from "./pages/Profile";
import { CustomerLogin, Register, AdminLogin } from "./pages/Auth";
import { AdminOverview, AdminProducts, AdminUsers, AdminCarts } from "./pages/Admin";

export default function App() {
  const { user } = useShop();
  return <Routes>
    <Route element={<StoreLayout/>}>
      <Route path="/" element={<Home/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/products/:id" element={<ProductDetails/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/favorites" element={<Favorites/>}/>
      <Route path="/login" element={user?.role==="customer"?<Navigate to="/"/>:<CustomerLogin/>}/>
      <Route path="/register" element={user?.role==="customer"?<Navigate to="/"/>:<Register/>}/>
      <Route element={<CustomerRoute/>}><Route path="/profile" element={<Profile/>}/></Route>
    </Route>
    <Route path="/admin/login" element={user?.role==="admin"?<Navigate to="/admin"/>:<AdminLogin/>}/>
    <Route element={<AdminRoute/>}><Route path="/admin" element={<AdminLayout/>}>
      <Route index element={<AdminOverview/>}/><Route path="products" element={<AdminProducts/>}/>
      <Route path="users" element={<AdminUsers/>}/><Route path="carts" element={<AdminCarts/>}/>
    </Route></Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>;
}
