// backend/models/restaurantModel.js
import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  ownerName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: false  // Changed from true to false
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    street: String,
    area: String,
    city: String,
    pincode: String
  },
  location: {
    type: String,
    required: true
  },
  cuisine: [String],
  rating: {
    type: Number,
    default: 4.0
  },
  totalRatings: {
    type: Number,
    default: 0
  },
  deliveryTime: {
    type: String,
    default: "30-40 min"
  },
  image: {
    type: String,
    default: "/images/restaurant/default.jpg"
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
export default Restaurant;