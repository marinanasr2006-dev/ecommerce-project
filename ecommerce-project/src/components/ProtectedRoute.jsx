import { Navigate, Outlet } from "react-router-dom";
import { useShop } from "../context/ShopContext";
export function CustomerRoute() {
  const { user } = useShop();
  return user?.role === "customer" ? <Outlet /> : <Navigate to="/login" replace />;
}
export function AdminRoute() {
  const { user } = useShop();
  return user?.role === "admin" ? <Outlet /> : <Navigate to="/admin/login" replace />;
}
