import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=DM+Sans:wght@400;500;600&display=swap');

        .pc-card {
          width: 260px;
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.07);
          transition: transform 0.3s cubic-bezier(.25,.8,.25,1), box-shadow 0.3s ease;
          font-family: 'DM Sans', sans-serif;
          position: relative;
          border: 1px solid #f0f0f0;
        }

        .pc-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(0,0,0,0.13);
        }

        .pc-img-wrapper {
          position: relative;
          width: 100%;
          height: 190px;
          overflow: hidden;
          background: #f5f5f5;
        }

        .pc-img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .pc-card:hover .pc-img-wrapper img {
          transform: scale(1.06);
        }

        .pc-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #0f172a;
          color: #fff;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 20px;
        }

        .pc-img-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e8e8e8, #f5f5f5);
        }

        .pc-img-placeholder svg {
          opacity: 0.3;
        }

        .pc-body {
          padding: 16px 18px 20px;
        }

        .pc-name {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          font-weight: 600;
          color: #0f172a;
          margin: 0 0 6px;
          line-height: 1.3;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pc-price {
          font-size: 18px;
          font-weight: 700;
          color: #6366f1;
          margin: 0 0 16px;
          letter-spacing: -0.3px;
        }

        .pc-price span {
          font-size: 12px;
          font-weight: 500;
          color: #94a3b8;
          margin-right: 2px;
        }

        .pc-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pc-btn-view {
          display: block;
          text-align: center;
          padding: 9px 0;
          background: transparent;
          border: 1.5px solid #0f172a;
          border-radius: 8px;
          color: #0f172a;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.3px;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, transform 0.15s;
        }

        .pc-btn-view:hover {
          background: #0f172a;
          color: #fff;
          transform: scale(1.01);
        }

        .pc-btn-cart {
          width: 100%;
          padding: 10px 0;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          border-radius: 8px;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 14px rgba(99,102,241,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
        }

        .pc-btn-cart:hover:not(.pc-btn-added) {
          opacity: 0.9;
          transform: scale(1.02);
          box-shadow: 0 6px 20px rgba(99,102,241,0.4);
        }

        .pc-btn-cart.pc-btn-added {
          background: linear-gradient(135deg, #10b981, #059669);
          box-shadow: 0 4px 14px rgba(16,185,129,0.3);
          cursor: default;
        }

        @media (max-width: 480px) {
          .pc-card {
            width: 100%;
            max-width: 340px;
          }
        }
      `}</style>

      <div className="pc-card">
        {/* Image Section */}
        <div className="pc-img-wrapper">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="pc-img-placeholder">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
          )}
          <div className="pc-badge">New</div>
        </div>

        {/* Body */}
        <div className="pc-body">
          <h3 className="pc-name">{product.name}</h3>
          <p className="pc-price">
            <span>Rs</span>
            {product.price?.toLocaleString("en-PK")}
          </p>

          <div className="pc-actions">
            {/* View Detail Button */}
            <Link to={`/product/${product._id}`} className="pc-btn-view">
              View Details
            </Link>

            {/* Add to Cart Button */}
            <button
              className={`pc-btn-cart ${added ? "pc-btn-added" : ""}`}
              onClick={handleAddToCart}
              disabled={added}
            >
              {added ? (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Added!
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCard;