// backend/controllers/restaurantController.js
import Restaurant from '../models/restaurantModel.js';
import Food from '../models/foodModel.js';
import bcrypt from 'bcrypt';

// Get all restaurants
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ isActive: true });
    res.json({ success: true, data: restaurants });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get single restaurant by ID
const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) {
      return res.json({ success: false, message: "Restaurant not found" });
    }
    res.json({ success: true, data: restaurant });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Get all foods from a specific restaurant
const getRestaurantFoods = async (req, res) => {
  try {
    const foods = await Food.find({ 
      restaurantId: req.params.id,
      isAvailable: true 
    });
    res.json({ success: true, data: foods });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Add new restaurant (for admin)
const addRestaurant = async (req, res) => {
  try {
    const { name, ownerName, email, password, phone, address, location, cuisine } = req.body;
    
    // Check if restaurant exists
    const exists = await Restaurant.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Restaurant already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newRestaurant = new Restaurant({
      name,
      ownerName,
      email,
      password: hashedPassword,
      phone,
      address,
      location,
      cuisine,
      image: req.file ? req.file.filename : "/images/restaurant/default.jpg"
    });

    await newRestaurant.save();
    res.json({ success: true, message: "Restaurant added successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Restaurant login
const loginRestaurant = async (req, res) => {
  try {
    const { email, password } = req.body;
    const restaurant = await Restaurant.findOne({ email });
    
    if (!restaurant) {
      return res.json({ success: false, message: "Restaurant not found" });
    }

    const isMatch = await bcrypt.compare(password, restaurant.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid password" });
    }

    res.json({ 
      success: true, 
      data: {
        id: restaurant._id,
        name: restaurant.name,
        email: restaurant.email
      }
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export { getRestaurants, getRestaurantById, getRestaurantFoods, addRestaurant, loginRestaurant };