import React, { useContext, useEffect } from "react";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/frontend_assets/assets";
import "./FoodItem.css";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  // ✅ FIRST define quantity
  const quantity = cartItems?.[id] ?? 0;

  // ✅ THEN use it in useEffect
  useEffect(() => {
    console.log(`🛒 Cart for ${name} (${id}):`, quantity);
  }, [quantity, id, name]);

  // 🔥 STRONG DEBUGGING
  useEffect(() => {
    console.log("%c🔥🔥🔥 FOOD ITEM RENDERED 🔥🔥🔥", "background: red; color: white; font-size: 16px");
    console.log("📦 Item ID:", id);
    console.log("📝 Item Name:", name);
    console.log("🖼️ Image Path:", image);
    console.log("🔗 Full Image URL:", window.location.origin + (image.startsWith('/') ? image : '/' + image));
    console.log("💰 Price:", price);
    console.log("🛒 Current Quantity:", quantity); // Now this will work
    console.log("------------------------");
  }, [id, name, image, price, quantity]); // Added quantity here

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(price);

  // Function to handle image error
  const handleImageError = (e) => {
    console.log("%c❌ IMAGE FAILED TO LOAD", "background: red; color: white");
    console.log("Failed URL:", e.target.src);
    console.log("Original path:", image);
    e.target.style.display = 'none';
    // Show a fallback div
    const container = e.target.parentNode;
    const fallback = document.createElement('div');
    fallback.style.width = '100%';
    fallback.style.height = '200px';
    fallback.style.backgroundColor = '#ff4444';
    fallback.style.color = 'white';
    fallback.style.display = 'flex';
    fallback.style.alignItems = 'center';
    fallback.style.justifyContent = 'center';
    fallback.style.fontWeight = 'bold';
    fallback.innerText = `❌ ${name}`;
    container.appendChild(fallback);
  };

  // Function to handle image load success
  const handleImageLoad = (e) => {
    console.log("%c✅ IMAGE LOADED SUCCESSFULLY", "background: green; color: white");
    console.log("Loaded URL:", e.target.src);
  };

  return (
    <div className="food-item" style={{ border: quantity > 0 ? '2px solid tomato' : 'none' }}>
      <div className="food-item-img-container">
        <img 
          src={image} 
          alt={name} 
          className="food-item-image"
          onError={handleImageError}
          onLoad={handleImageLoad}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
        />

        {quantity === 0 ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className="food-item-counter">
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="remove" />
            <p>{quantity}</p>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="add" />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" className="rating-stars" />
        </div>

        <p className="food-item-price">{formattedPrice}</p>
        <p className="food-item-desc">{description}</p>
      </div>
    </div>
  );
};

export default FoodItem;