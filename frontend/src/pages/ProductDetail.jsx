import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => {
        const item = res.data.find(p => p._id === id);
        setProduct(item);
      });
  }, [id]);

  if (!product) return (
    <div className="loading-state">
      <div className="spinner"></div>
    </div>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        .detail-wrapper {
          min-height: 100vh;
          background: #080a14;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 100px 5%;
          font-family: 'DM Sans', sans-serif;
        }

        .product-main-card {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 50px;
          max-width: 1100px;
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 40px;
          padding: 40px;
          box-shadow: 0 40px 100px rgba(0,0,0,0.4);
          transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* --- LEFT SIDE: IMAGE --- */
        .image-container {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 30px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .product-img {
          width: 100%;
          height: auto;
          object-fit: cover;
          transition: transform 0.8s ease;
        }

        .image-container:hover .product-img {
          transform: scale(1.08);
        }

        /* --- RIGHT SIDE: DETAILS --- */
        .info-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .category-badge {
          display: inline-block;
          color: #6366f1;
          font-weight: 700;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 15px;
        }

        .p-name {
          font-family: 'Syne', sans-serif;
          color: #fff;
          font-size: 45px;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
          letter-spacing: -1.5px;
        }

        .p-desc {
          color: rgba(255, 255, 255, 0.5);
          font-size: 16px;
          line-height: 1.7;
          margin-bottom: 30px;
        }

        .p-price-box {
          display: flex;
          align-items: baseline;
          gap: 10px;
          margin-bottom: 35px;
        }

        .p-price {
          font-size: 36px;
          font-weight: 800;
          color: #fff;
        }

        .p-currency {
          color: #818cf8;
          font-size: 18px;
          font-weight: 600;
        }

        .actions {
          display: flex;
          gap: 15px;
        }

        .add-cart-btn {
          flex: 1;
          padding: 18px;
          border-radius: 16px;
          border: none;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          color: #fff;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
        }

        .add-cart-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(99, 102, 241, 0.5);
          filter: brightness(1.1);
        }

        .loading-state {
          height: 100vh;
          background: #080a14;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .spinner {
          width: 40px;
          height: 40px;
          border: 3px solid rgba(99, 102, 241, 0.1);
          border-top-color: #6366f1;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .product-main-card {
            grid-template-columns: 1fr;
            padding: 30px;
            margin-top: 50px;
          }
          .p-name { font-size: 32px; }
        }
      `}</style>

      <div className="detail-wrapper">
        <div className="product-main-card">
          
          {/* Product Image Section */}
          <div className="image-container">
            <img 
              src={product.image || "https://picsum.photos/600/800"} 
              alt={product.name} 
              className="product-img" 
            />
          </div>

          {/* Product Details Section */}
          <div className="info-panel">
            <span className="category-badge">Premium Collection</span>
            <h1 className="p-name">{product.name}</h1>
            <p className="p-desc">{product.description}</p>
            
            <div className="p-price-box">
              <span className="p-currency">PKR</span>
              <span className="p-price">{product.price}</span>
            </div>

            <div className="actions">
              <button 
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart — Get it Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default ProductDetail;