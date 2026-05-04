import { createContext, useState, useEffect } from "react";
import axios from "axios";
import toast from 'react-hot-toast';

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const getUserId = () => {
    const userData = localStorage.getItem("user");
    if (!userData) return null;
    const user = JSON.parse(userData);
    return user._id || user.id; // Dono possibilities check kar li
  };

  const fetchCart = async () => {
    const userId = getUserId();
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/cart/${userId}`);
      setCart(res.data?.items || []);
    } catch (err) {
      console.error("Fetch Error:", err);
    }
  };

  const addToCart = async (product) => {
    const userId = getUserId();
    if (!userId) return toast.error("Please login first!");

    try {
      const res = await axios.post("http://localhost:5000/api/cart/add", { userId, product });
      setCart(res.data.items);
      // Status message handled in ProductDetail.js
    } catch (err) {
      console.error("Add Error:", err);
    }
  };

  const removeFromCart = async (productId) => {
    const userId = getUserId();
    if (!userId) return;

    try {
      // URL must match Backend exactly
      const res = await axios.delete(`http://localhost:5000/api/cart/remove/${userId}/${productId}`);
      
      if (res.status === 200) {
        setCart(res.data.items);
        toast.success("Removed from cart 🗑️", {
          style: { background: '#1e1e2e', color: '#fff' }
        });
      }
    } catch (err) {
      console.error("Delete Error:", err);
      toast.error("Failed to remove item");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, addToCart, fetchCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}