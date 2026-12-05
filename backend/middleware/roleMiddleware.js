// This new middleware checks if a logged-in user has the required role.
// It should be used AFTER the 'protect' middleware in your routes.

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    // This check assumes that the 'protect' middleware has already run
    // and attached the user object to the request.
    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized, user data not found.');
    }

    // Check if the user's role is included in the list of allowed roles for the route.
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403); // 403 Forbidden status
      throw new Error(
        `Forbidden. Your role ('${req.user.role}') is not authorized to access this route.`
      );
    }

    // If the user has an allowed role, proceed to the controller.
    next();
  };
};

export default roleMiddleware;
