export const authorizeRoles =
  (...allowedRoles) => {
    return (
      req,
      res,
      next
    ) => {
      const userRole =
        req.user.role;

      const isAllowed =
        allowedRoles.includes(
          userRole
        );

      if (!isAllowed) {
        return res.status(403).json({
          success: false,
          message: "Forbidden",
        });
      }

      next();
    };
  };