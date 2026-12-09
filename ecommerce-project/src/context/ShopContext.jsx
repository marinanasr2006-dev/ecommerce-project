import { createContext, useContext, useEffect, useMemo, useState } from "react";
import axios from "axios";

const ShopContext = createContext(null);
const API = "https://dummyjson.com";

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("forma_user") || "null"));
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("forma_cart") || "[]"));
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem("forma_favorites") || "[]"));

  useEffect(() => { localStorage.setItem("forma_user", JSON.stringify(user)); }, [user]);
  useEffect(() => { localStorage.setItem("forma_cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("forma_favorites", JSON.stringify(favorites)); }, [favorites]);

  useEffect(() => {
    async function load() {
      try {
        const [p, u, c] = await Promise.all([
          axios.get(`${API}/products?limit=100`),
          axios.get(`${API}/users?limit=100`),
          axios.get(`${API}/carts?limit=100`)
        ]);
        setProducts(p.data.products);
        setUsers(u.data.users);
        setCarts(c.data.carts);
      } catch (error) {
        console.error("Could not load store data:", error);
      } finally { setLoading(false); }
    }
    load();
  }, []);

  async function login(username, password) {
    const response = await axios.post(`${API}/auth/login`, { username, password, expiresInMins: 60 });
    const loggedUser = { ...response.data, role: "customer" };
    setUser(loggedUser);
    return loggedUser;
  }

  function adminLogin(email, password) {
    if (email.trim().toLowerCase() !== "admin@forma.com" || password !== "Admin123") {
      throw new Error("Incorrect admin email or password.");
    }
    const admin = { id: "admin", firstName: "Store", lastName: "Admin", email, role: "admin", username: "admin" };
    setUser(admin);
    return admin;
  }

  function register(form) {
    const customer = {
      id: Date.now(), firstName: form.firstName, lastName: form.lastName,
      email: form.email, username: form.username, role: "customer"
    };
    const saved = JSON.parse(localStorage.getItem("forma_registered") || "[]");
    localStorage.setItem("forma_registered", JSON.stringify([...saved, { ...customer, password: form.password }]));
    setUser(customer);
    return customer;
  }

  function logout() { setUser(null); }
  function addToCart(product) {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  }
  function updateQuantity(id, quantity) {
    if (quantity < 1) { removeFromCart(id); return; }
    setCart(current => current.map(item => item.id === id ? { ...item, quantity } : item));
  }
  function removeFromCart(id) { setCart(current => current.filter(item => item.id !== id)); }
  function toggleFavorite(product) {
    setFavorites(current => current.some(item => item.id === product.id)
      ? current.filter(item => item.id !== product.id) : [...current, product]);
  }

  async function addProduct(product) {
    const response = await axios.post(`${API}/products/add`, product);
    setProducts(current => [{ ...response.data, id: response.data.id || Date.now() }, ...current]);
  }
  async function updateProduct(id, changes) {
    const response = await axios.put(`${API}/products/${id}`, changes);
    setProducts(current => current.map(p => p.id === id ? { ...p, ...changes, ...response.data } : p));
  }
  async function deleteProduct(id) {
    await axios.delete(`${API}/products/${id}`);
    setProducts(current => current.filter(p => p.id !== id));
  }
  async function deleteUser(id) {
    await axios.delete(`${API}/users/${id}`);
    setUsers(current => current.filter(u => u.id !== id));
  }
  async function updateCart(id, changes) {
    const response = await axios.put(`${API}/carts/${id}`, changes);
    setCarts(current => current.map(c => c.id === id ? { ...c, ...response.data, ...changes } : c));
  }
  async function deleteCart(id) {
    await axios.delete(`${API}/carts/${id}`);
    setCarts(current => current.filter(c => c.id !== id));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({
    products, users, carts, loading, user, cart, favorites, cartCount, cartTotal,
    login, adminLogin, register, logout, addToCart, updateQuantity, removeFromCart,
    toggleFavorite, addProduct, updateProduct, deleteProduct, deleteUser, updateCart, deleteCart
  }), [products, users, carts, loading, user, cart, favorites, cartCount, cartTotal]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
