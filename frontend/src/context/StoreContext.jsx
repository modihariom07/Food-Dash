import { useState, createContext, useEffect } from "react";
import { food_list } from "../assets/assets";

/* 1 Create Context */
export const StoreContext = createContext(null);


/* 2 Provider Component */
const StoreContextProvider = (props) => {

  const url = "https://food-dash-6jpi.onrender.com";
  const [token, setToken] = useState("");

  // ✅ ADDED: Global Cart State
  const [cart, setCart] = useState({});

  // ✅ ADDED: Add to Cart function
  const addToCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  // ✅ ADDED: Remove from Cart function
  const removeFromCart = (id) => {
    setCart(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) - 1)
    }));
  };

  /* To prevent the user from being logged out when 
   they refresh the page. */
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
    }
  }, []);

  /* 3 Data to share globally */
  const contextValue = {
    food_list,
    cart,              // ✅ ADDED
    addToCart,         // ✅ ADDED
    removeFromCart,    // ✅ ADDED  
    url,
    token,
    setToken
  };

  /* 4 Return Provider */
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
