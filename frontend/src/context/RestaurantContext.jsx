// frontend/src/context/RestaurantContext.jsx
import { createContext, useState } from 'react';
import axios from 'axios';

// Create the context
export const RestaurantContext = createContext();

// Create the provider component
const RestaurantContextProvider = ({ children }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [restaurantFoods, setRestaurantFoods] = useState([]);
  const [loading, setLoading] = useState(false);

  const backendUrl = "http://localhost:4000"; // Use directly for now

  const fetchRestaurants = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${backendUrl}/api/restaurant/list`);
      console.log("Restaurants response:", response.data);
      if (response.data.success) {
        setRestaurants(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching restaurants:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurantById = async (restaurantId) => {
    setLoading(true);
    try {
      console.log("Fetching restaurant by ID:", restaurantId);
      const response = await axios.get(`${backendUrl}/api/restaurant/${restaurantId}`);
      console.log("Restaurant by ID response:", response.data);
      if (response.data.success) {
        setSelectedRestaurant(response.data.data);
      } else {
        setSelectedRestaurant(null);
      }
    } catch (error) {
      console.error("Error fetching restaurant:", error);
      setSelectedRestaurant(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchRestaurantFoods = async (restaurantId) => {
    setLoading(true);
    try {
      console.log("Fetching foods for restaurant:", restaurantId);
      const response = await axios.get(`${backendUrl}/api/restaurant/${restaurantId}/foods`);
      console.log("Restaurant foods response:", response.data);
      if (response.data.success) {
        setRestaurantFoods(response.data.data);
      } else {
        setRestaurantFoods([]);
      }
    } catch (error) {
      console.error("Error fetching restaurant foods:", error);
      setRestaurantFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    restaurants,
    selectedRestaurant,
    restaurantFoods,
    loading,
    fetchRestaurants,
    fetchRestaurantById,
    fetchRestaurantFoods
  };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
};

// Export both the context and the provider
export { RestaurantContextProvider };
export default RestaurantContextProvider;