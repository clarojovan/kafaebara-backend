import express from 'express';
import { addToCart, getCartItems, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../auth.js';

const router = express.Router();

router.post('/', protect, addToCart);
router.get('/', protect, getCartItems);
router.delete('/:id', protect, removeFromCart);

export default router;