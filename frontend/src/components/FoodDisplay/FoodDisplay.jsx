import React, { useContext, useEffect } from "react";
import { useNavigate } from 'react-router-dom';  // ADD THIS
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category }) => {
  const { food_list, loading } = useContext(StoreContext);
  const navigate = useNavigate();  // ADD THIS for navigation

  useEffect(() => {
    console.log("📊 FOOD DISPLAY MOUNTED");
    console.log("Loading state:", loading);
    console.log("Food list from context:", food_list);
    console.log("Number of items:", food_list?.length || 0);
  }, [food_list, loading]);

  // ADD THIS: Handle dish click to go to restaurant page
  const handleFoodClick = (food) => {
    console.log("Dish clicked:", food.name, "Restaurant ID:", food.restaurantId);
    navigate(`/restaurant/${food.restaurantId}`);
  };

  // Filter the items
  const filteredItems = food_list?.filter(
    (item) => category === "All" || item.category === category
  ) || [];

  return (
    <div className="food-display" id="food-display">
      <h2>Top dishes near you</h2>
      <p>Total items showing: {filteredItems.length}</p>

      <div className="food-display-list">
        {filteredItems.map((item, index) => {
          // 🔥 Your existing image path fix
          const imagePath = `/images/food/${item.image}`;
          
          console.log(`Rendering ${item.name} with image:`, imagePath);
          
          return (
            <div 
              key={item._id || index}
              onClick={() => handleFoodClick(item)}  // ADD THIS
              style={{ cursor: 'pointer' }}          // ADD THIS
            >
              <FoodItem
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={imagePath}  // ✅ Your corrected path
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;