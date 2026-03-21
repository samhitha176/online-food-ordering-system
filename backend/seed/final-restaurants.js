// backend/seed/final-restaurants.js
import mongoose from 'mongoose';
import Restaurant from '../models/restaurantModel.js';
import Food from '../models/foodModel.js';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/food-ordering');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Restaurant.deleteMany({});
    await Food.deleteMany({});
    console.log('✅ Cleared existing restaurants and foods');

    // Create restaurants (WITHOUT password field)
    const restaurants = await Restaurant.insertMany([
      {
        name: "Srikanya Comfort Restaurant",
        ownerName: "Rajesh Kumar",
        email: "quickbite@restaurant.com",
        // password field omitted completely
        phone: "9876543210",
        address: {
          street: "Main Road",
          area: "Rajendra Nagar",
          city: "Kakinada",
          pincode: "533003"
        },
        location: "Rajendra Nagar, Kakinada",
        cuisine: ["North Indian", "Fast Food"],
        rating: 4.3,
        totalRatings: 500,
        deliveryTime: "30-40 min",
        image: "/images/restaurant/quickbite.jpg",
        isActive: true
      },
      {
        name: "Haveli Restaurant",
        ownerName: "Priya Sharma",
        email: "spicekitchen@restaurant.com",
        phone: "8765432109",
        address: {
          street: "Beach Road",
          area: "Jagannaickpur",
          city: "Kakinada",
          pincode: "533002"
        },
        location: "Beach Road, Kakinada",
        cuisine: ["South Indian", "Chinese"],
        rating: 4.1,
        totalRatings: 350,
        deliveryTime: "35-45 min",
        image: "/images/restaurant/spicekitchen.jpg",
        isActive: true
      },
      {
        name: "Yati Restaurant",
        ownerName: "Suresh Reddy",
        email: "healthybowl@restaurant.com",
        phone: "7654321098",
        address: {
          street: "Temple Street",
          area: "Ramanayyapeta",
          city: "Kakinada",
          pincode: "533004"
        },
        location: "Ramanayyapeta, Kakinada",
        cuisine: ["Salads", "Healthy Food"],
        rating: 4.5,
        totalRatings: 200,
        deliveryTime: "25-35 min",
        image: "/images/restaurant/healthybowl.jpg",
        isActive: true
      }
    ]);

    console.log("✅ Restaurants created:", restaurants.map(r => r.name));

    // Your food items (keeping your exact data)
    const foodItems = [
      // Quick Bite foods
      {
        name: "Veg Spring Rolls",
        description: "Crispy rolls filled with veggies",
        price: 90,
        category: "Rolls",
        image: "rolls.jpg",  // Just the filename, not the full path
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: true
      },
      {
        name: "Paneer Rolls",
        description: "Spicy paneer stuffed rolls",
        price: 110,
        category: "Rolls",
        image: "paneer-rolls2.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Veg Hakka Noodles",
        description: "Stir-fried noodles with veggies",
        price: 140,
        category: "Noodles",
        image: "noodles.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Schezwan Noodles",
        description: "Spicy Chinese noodles",
        price: 160,
        category: "Noodles",
        image: "schezwan-noodles.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: true
      },
      {
        name: "White Sauce Pasta",
        description: "Creamy alfredo pasta",
        price: 210,
        category: "Pasta",
        image: "pasta.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Red Sauce Pasta",
        description: "Spicy Arrabiata pasta",
        price: 200,
        category: "Pasta",
        image: "pasta2.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Chocolate Brownie",
        description: "Warm chocolate brownie",
        price: 80,
        category: "Deserts",
        image: "brownie.jpg",
        restaurantId: restaurants[0]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: true
      },
      
      // Spice Kitchen foods
      {
        name: "Gulab Jamun",
        description: "Sweet Indian dessert",
        price: 60,
        category: "Deserts",
        image: "gulabjamun.jpg",
        restaurantId: restaurants[1]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Veg Sandwich",
        description: "Toasted sandwich with fresh veggies",
        price: 100,
        category: "Sandwich",
        image: "sandwich.jpg",
        restaurantId: restaurants[1]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Cheese Sandwich",
        description: "Loaded cheese sandwich",
        price: 130,
        category: "Sandwich",
        image: "sandwich2.jpg",
        restaurantId: restaurants[1]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      
      // Healthy Bowl foods
      {
        name: "Fresh Salad Bowl",
        description: "Healthy salad with veggies & dressing",
        price: 120,
        category: "Salad",
        image: "salad.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: true
      },
      {
        name: "Caesar Salad",
        description: "Romaine lettuce with croutons",
        price: 150,
        category: "Salad",
        image: "salad2.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Veg Thali",
        description: "Complete Indian veg meal",
        price: 180,
        category: "Pure Veg",
        image: "vegthali.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Paneer Curry",
        description: "Soft paneer cubes in gravy",
        price: 160,
        category: "Pure Veg",
        image: "paneer.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Rainbow Cake Slice",
        description: "Soft layered cake",
        price: 90,
        category: "Cake",
        image: "cake.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      },
      {
        name: "Chocolate Truffle Cake",
        description: "Rich dark chocolate cake",
        price: 150,
        category: "Cake",
        image: "cake2.jpg",
        restaurantId: restaurants[2]._id,
        foodType: "veg",
        isAvailable: true,
        isBestSeller: false
      }
    ];

    await Food.insertMany(foodItems);
    console.log(`✅ ${foodItems.length} food items created with restaurant assignments!`);

    console.log("\n🎉 Database seeded successfully!");
    console.log("\nRestaurants added:");
    restaurants.forEach(r => console.log(`- ${r.name} (ID: ${r._id})`));

    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
  }
};

seedDatabase();