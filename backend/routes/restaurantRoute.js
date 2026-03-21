// backend/routes/restaurantRoute.js
import express from 'express';
import { 
  getRestaurants, 
  getRestaurantById, 
  getRestaurantFoods,
  addRestaurant,
  loginRestaurant 
} from '../controllers/restaurantController.js';
import multer from 'multer';

const router = express.Router();

// Image storage configuration
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}_${file.originalname}`);
  }
});
const upload = multer({ storage: storage });

// Public routes
router.get('/list', getRestaurants);
router.get('/:id', getRestaurantById);
router.get('/:id/foods', getRestaurantFoods);
router.post('/login', loginRestaurant);

// Admin only route
router.post('/add', upload.single('image'), addRestaurant);

export default router;