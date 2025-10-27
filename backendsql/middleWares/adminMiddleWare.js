    export const adminMiddleware = (req, res, next) => {
    if (req.user && req.user.role == "admin") {
        next();
    } else {
        console.log(req.user)
        res.status(403).json({ error: "Access denied. Admins only." });
    }
    };
