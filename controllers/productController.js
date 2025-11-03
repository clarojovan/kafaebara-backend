import pool from '../db.js';
import products from '../data/product.js';

// Get all products
export const getAllProducts = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products');  
        res.json(result.rows);
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

// Get product by ID
export const getProductById = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM products WHERE id = $1', [req.params.id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
            res.json(result.rows[0]);
        }
    } catch (error) {
        console.error('Error fetching product by ID:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};