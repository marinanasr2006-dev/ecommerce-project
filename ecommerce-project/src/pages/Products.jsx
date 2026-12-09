import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

export default function Products() {
  const { products, loading } = useShop();
  const [params] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") || "all");
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);
  const perPage = 12;
  const categories = [...new Set(products.map(p => p.category))].sort();
  const filtered = useMemo(() => {
    let list = products.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) && (category === "all" || p.category === category));
    if (sort === "low") list = [...list].sort((a,b) => a.price-b.price);
    if (sort === "high") list = [...list].sort((a,b) => b.price-a.price);
    if (sort === "rating") list = [...list].sort((a,b) => b.rating-a.rating);
    return list;
  }, [products, search, category, sort]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page-1)*perPage, page*perPage);
  if (loading) return <Loading />;
  return <div className="page-container"><div className="page-intro"><span className="eyebrow">THE COLLECTION</span><h1>Find your <em>something.</em></h1><p>Good design, useful details, and things worth keeping.</p></div>
    <div className="catalog-toolbar"><div className="search-field"><i className="bi bi-search"></i><input value={search} onChange={e => {setSearch(e.target.value);setPage(1);}} placeholder="Search the collection..."/></div><select value={category} onChange={e => {setCategory(e.target.value);setPage(1);}}><option value="all">All categories</option>{categories.map(c => <option key={c} value={c}>{c}</option>)}</select><select value={sort} onChange={e => setSort(e.target.value)}><option value="default">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div>
    <div className="results-line">{filtered.length} products <span>Page {page} of {pageCount}</span></div>
    {visible.length ? <div className="product-grid">{visible.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><i className="bi bi-search"></i><h3>No products found</h3><p>Try another search or category.</p></div>}
    <div className="pagination-row"><button disabled={page===1} onClick={() => {setPage(page-1);window.scrollTo(0,0);}}>Previous</button><span>{page} / {pageCount}</span><button disabled={page===pageCount} onClick={() => {setPage(page+1);window.scrollTo(0,0);}}>Next</button></div>
  </div>;
}
