import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <>
      <style>{`
        .home-container {
          padding: 40px 8%;
          background: #080a14;
          min-height: 100vh;
        }
        .home-title {
          font-family: 'Syne', sans-serif;
          color: #fff;
          font-size: 38px;
          margin-bottom: 30px;
          letter-spacing: -1px;
        }
        .home-title span { color: #6366f1; }
        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 25px;
        }
      `}</style>

      <div className="home-container">
        <h1 className="home-title">Featured <span>Products</span></h1>
        <div className="product-grid">
          {products.map(p => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;