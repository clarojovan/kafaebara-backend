import pool from '../db.js';

export const addToCart = async (req, res) => {
    const user_id = req.user.id;
        const { price_id, qty } = req.body;  
        try {
            await pool.query(
                'INSERT INTO cart (user_id, price_id, qty) VALUES ($1, $2, $3)',
                [user_id, price_id, qty]
            );
            res.json({ message: 'Item added to cart' });
        } catch (error) {
            console.error('Error adding item to cart:', error);
            res.status(500).json({ message: 'Internal server error' });
        }   
    };

export const getCartItems = async (req, res) => {
        const user_Id = req.user.id;  
        try { 
            const result = await pool.query(
                `SELECT c.id, p.name, p.price, c.qty
                 FROM cart c
                 JOIN products p ON c.price_id = p.id
                 WHERE c.user_id = $1`,
                [user_Id]
            );
            res.json(result.rows);
        } catch (error) {
            console.error('Error fetching cart items:', error);
            res.status(500).json({ message: 'Internal server error' });
        }   
    };

export const removeFromCart = async (req, res) => {
        const user_id = req.user.id; 
        const { id } = req.params;
         
        try {
            await pool.query('DELETE FROM cart WHERE id = $1', [id]);
            res.json({ message: 'Item removed from cart' });
        } catch (error) {
            console.error('Error removing item from cart:', error);
            res.status(500).json({ message: 'Internal server error' });
        }   
    };