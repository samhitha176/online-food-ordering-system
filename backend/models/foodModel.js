import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  
  // NEW: Link food to a restaurant
  restaurantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true
  },
  
  // NEW: Vegetarian/Non-veg classification
  foodType: {
    type: String,
    enum: ['veg', 'non-veg', 'vegan'],
    default: 'veg'
  },
  
  // NEW: Stock availability
  isAvailable: {
    type: Boolean,
    default: true
  },
  
  // NEW: Mark popular items
  isBestSeller: {
    type: Boolean,
    default: false
  }
});

const foodModel = mongoose.models.food || mongoose.model("food", foodSchema);

export default foodModel;