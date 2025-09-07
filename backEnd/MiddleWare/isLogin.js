import jwt from "jsonwebtoken";

export const isLogin = (req, res, next) => {
  try {
    const token = req?.headers?.authorization?.split(" ")[1];
    const { role = null, id = null } = jwt.verify(token, process.env.JWT_SC);
    if (!token) {
      throw new Error("no token");
    }
    req.role = role;
    req.userId = id;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "You are not Login !",
    });
  }
};
export default isLogin;
