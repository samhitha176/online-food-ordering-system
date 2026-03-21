import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [food_list, setFoodList] = useState([]);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(true);

  const url = "http://localhost:4000";

  // ✅ DEFINE FUNCTIONS FIRST
  // Add to cart
  const addToCart = async (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));

    if (token) {
      try {
        await axios.post(
          `${url}/api/cart/add`,
          { itemId },
          { headers: { token: token } }
        );
      } catch (err) {
        console.log("Cart sync error:", err);
      }
    }
  };

  // Remove from cart
  const removeFromCart = async (itemId) => {
    setCartItems((prev) => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const updated = { ...prev };
        delete updated[itemId];
        return updated;
      }
      return { ...prev, [itemId]: current - 1 };
    });

    if (token) {
      try {
        await axios.post(
          `${url}/api/cart/remove`,
          { itemId },
          { headers: { token: token } }
        );
      } catch (err) {
        console.log("Cart sync error:", err);
      }
    }
  };

  // Get total cart amount
  const getTotalCartAmount = () => {
    let total = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const info = food_list.find((f) => f._id === item);
        if (info) {
          total += info.price * cartItems[item];
        }
      }
    }
    return total;
  };

  // Fetch food list
  const fetchFoodList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setFoodList(response.data.data);
      }
    } catch (err) {
      toast.error("Failed to load food items");
    } finally {
      setLoading(false);
    }
  };

  // Load cart data
  const loadCartData = async (token) => {
    try {
      const response = await axios.post(
        `${url}/api/cart/get`,
        {},
        { headers: { token: token } }
      );
      if (response.data.success) {
        setCartItems(response.data.cartData || {});
      }
    } catch (err) {
      console.log("Error loading cart:", err);
    }
  };

  // ✅ THEN USE THEM IN USEEFFECT
  useEffect(() => {
    const init = async () => {
      await fetchFoodList();
      const storedToken = localStorage.getItem("token");
      if (storedToken) {
        setToken(storedToken);
        await loadCartData(storedToken);
      }
    };
    init();
  }, []);

  // ✅ FINALLY CREATE THE CONTEXT VALUE OBJECT
  const contextValue = {
    food_list,
    cartItems,
    addToCart,        // Now these are defined!
    removeFromCart,   // Now these are defined!
    getTotalCartAmount,
    url,
    token,
    setToken,
    loading,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;