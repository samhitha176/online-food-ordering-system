import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import StoreContextProvider from "./context/StoreContext.jsx";
import RestaurantContextProvider from "./context/RestaurantContext.jsx"; // Add this

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <RestaurantContextProvider>  {/* First wrap with RestaurantContext */}
      <StoreContextProvider>      {/* Then wrap with StoreContext */}
        <App />
      </StoreContextProvider>
    </RestaurantContextProvider>
  </BrowserRouter>
);