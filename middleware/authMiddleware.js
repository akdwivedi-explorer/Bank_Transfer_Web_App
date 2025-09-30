export function isAuthenticated(req, res, next) {
    if (req.session.user) return next();
    return res.status(401).json({ message: "Unauthorized, please login" });
  }
  
  export function authorizeRoles(...roles) {
    return (req, res, next) => {
      if (!req.session.user) return res.status(401).json({ message: "Login required" });
      if (!roles.includes(req.session.user.role)) {
        return res.status(403).json({ message: "Forbidden: Not enough permissions" });
      }
      next();
    };
  }
  