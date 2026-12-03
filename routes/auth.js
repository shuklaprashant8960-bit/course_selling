

const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET;

// User authentication
function userAuth(req, res, next) {
    const token = req.headers.token;

    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).send("User authentication failed");
    }
}

// Admin authentication
function adminAuth(req, res, next) {
    const token = req.headers.token;

    try {
        const decoded = jwt.verify(token, ADMIN_JWT_SECRET);

        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).send("Admin authentication failed");
    }
}

module.exports = {
    userAuth,
    adminAuth
};