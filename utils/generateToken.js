import jwt from 'jsonwebtoken';

const generateToken = (id) => {
    return jwt.sign({ id }, "kafaebara_secret_key", {
        expiresIn: '30d',
    });
};

export default generateToken;   