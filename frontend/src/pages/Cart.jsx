import { useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, fetchCart, removeFromCart } = useContext(CartContext);

  useEffect(() => {
    fetchCart();
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;700&display=swap');

        .cart-wrapper {
          min-height: 100vh;
          background: #080a14;
          padding: 120px 8% 60px;
          font-family: 'DM Sans', sans-serif;
          color: #fff;
        }
        .cart-header { margin-bottom: 40px; }
        .cart-header h2 { font-family: 'Syne', sans-serif; font-size: 42px; letter-spacing: -1.5px; color: #fff;}
        .cart-header span { color: #6366f1; }

        .cart-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 40px;
        }

        .cart-card {
          background: rgba(255, 255, 255, 0.02);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 24px;
          padding: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .item-info h3 { font-family: 'Syne', sans-serif; margin-bottom: 8px; font-size: 20px; }
        .qty-tag { background: rgba(99, 102, 241, 0.1); color: #818cf8; padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: bold; }

        .item-right { display: flex; align-items: center; gap: 25px; }
        .item-price { font-size: 18px; font-weight: 700; }

        .remove-btn {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
          padding: 10px 18px;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }

        .remove-btn:hover {
          background: #ef4444;
          color: #fff;
          box-shadow: 0 0 20px rgba(239, 68, 68, 0.3);
        }

        .summary-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 35px;
          border-radius: 30px;
          height: fit-content;
          position: sticky;
          top: 120px;
        }

        .total-line {
          border-top: 1px dashed rgba(255, 255, 255, 0.2);
          margin-top: 20px;
          padding-top: 20px;
          display: flex;
          justify-content: space-between;
          font-size: 24px;
          font-weight: 800;
        }

        .checkout-btn {
          width: 100%;
          margin-top: 30px;
          padding: 18px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border: none;
          border-radius: 15px;
          color: #fff;
          font-weight: 700;
          cursor: pointer;
        }

        @media (max-width: 950px) { .cart-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="cart-wrapper">
        <div className="cart-header">
          <h2>Your <span>Cart Vault</span></h2>
        </div>

        {cart.length === 0 ? (
          <div style={{textAlign: 'center', py: 50, opacity: 0.5}}>Cart is empty. Go add some tech!</div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.productId} className="cart-card">
                  <div className="item-info">
                    <h3>{item.name}</h3>
                    <span className="qty-tag">Quantity: {item.quantity}</span>
                  </div>
                  <div className="item-right">
                    <span className="item-price">Rs {item.price * item.quantity}</span>
                    <button 
                      className="remove-btn" 
                      onClick={() => removeFromCart(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="summary-box">
              <h3 style={{fontFamily: 'Syne', marginBottom: '20px'}}>Summary</h3>
              <div style={{display:'flex', justifyContent:'space-between', marginBottom: '10px'}}>
                <span>Subtotal</span><span>Rs {subtotal}</span>
              </div>
              <div style={{display:'flex', justifyContent:'space-between', color: '#4ade80'}}>
                <span>Shipping</span><span>FREE</span>
              </div>
              <div className="total-line">
                <span>Total</span><span>Rs {subtotal}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;