import jwt from "jsonwebtoken"

export const isLogin = (req, res, next) => {
  try {
    const token = req?.headers?.authorization?.split(" ")?.[1]
    if (!token) {
        throw new Error("no token")
    }
    next()

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "You are not Login !",
    });
  }
};
export default isLogin;
