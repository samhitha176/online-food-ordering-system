// frontend/src/pages/Restaurant/RestaurantPage.jsx
import { useEffect, useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { RestaurantContext } from '../../context/RestaurantContext';
import { StoreContext } from '../../context/StoreContext';
import './RestaurantPage.css';

const RestaurantPage = () => {
  const { restaurantId } = useParams();
  const [activeCategory, setActiveCategory] = useState('all');
  
  const restaurantContext = useContext(RestaurantContext);
  const storeContext = useContext(StoreContext);

  if (!restaurantContext) {
    return <div className="error">RestaurantContext not available</div>;
  }

  const { selectedRestaurant, restaurantFoods, fetchRestaurantById, fetchRestaurantFoods, loading } = restaurantContext;
  const { addToCart } = storeContext || {};

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurantById(restaurantId);
      fetchRestaurantFoods(restaurantId);
    }
  }, [restaurantId]);

  // Get unique categories
  const categories = restaurantFoods?.length 
    ? ['all', ...new Set(restaurantFoods.map(item => item.category))]
    : ['all'];

  // Filter foods by category
  const filteredFoods = activeCategory === 'all' 
    ? restaurantFoods || [] 
    : (restaurantFoods || []).filter(food => food.category === activeCategory);

  if (loading) {
    return <div className="loading">Loading restaurant...</div>;
  }

  if (!selectedRestaurant) {
    return (
      <div className="error">
        <h2>Restaurant not found</h2>
        <p>ID: {restaurantId}</p>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="restaurant-page">
      {/* Restaurant Header with image and info */}
      <div className="restaurant-header">
        <img 
          src={selectedRestaurant.image || '/images/restaurant/default.jpg'} 
          alt={selectedRestaurant.name}
          onError={(e) => {
            e.target.src = '/images/restaurant/default.jpg';
          }}
        />
        <div className="restaurant-info">
          <h1>{selectedRestaurant.name}</h1>
          <p className="location">📍 {selectedRestaurant.location}</p>
          <div className="restaurant-stats">
            <span className="rating">⭐ {selectedRestaurant.rating} ({selectedRestaurant.totalRatings}+ ratings)</span>
            <span>🕐 {selectedRestaurant.deliveryTime}</span>
          </div>
          <p className="cuisine">{selectedRestaurant.cuisine?.join(' • ')}</p>
        </div>
      </div>

      {/* Category Tabs */}
      {restaurantFoods?.length > 0 && (
        <div className="category-tabs">
          {categories.map(category => (
            <button
              key={category}
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Menu Items */}
      <div className="menu-items">
        <h2>{activeCategory === 'all' ? 'All Items' : activeCategory}</h2>
        <p>Total items: {filteredFoods.length}</p>
        
        {filteredFoods.length === 0 ? (
          <p>No items found in this category</p>
        ) : (
          filteredFoods.map((food, index) => (
            <div key={food._id}>
              <div className="dish-item">
                <img 
                  src={`/images/food/${food.image}`} 
                  alt={food.name}
                  onError={(e) => {
                    e.target.src = '/images/food/default.jpg';
                  }}
                />
                <div className="dish-details">
                  <h3>{food.name}</h3>
                  <p className="description">{food.description}</p>
                  <p className="price">₹{food.price}.00</p>
                  {food.isBestSeller && <span className="best-seller">Best Seller</span>}
                </div>
                <button 
                  className="add-to-cart"
                  onClick={() => addToCart && addToCart(food._id)}
                >
                  ADD
                </button>
              </div>
              {index < filteredFoods.length - 1 && <hr />}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RestaurantPage;