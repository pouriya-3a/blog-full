import jwt from "jsonwebtoken"

export const isAdmin = (req, res, next) => {
  try {
    const token = req?.headers?.authorization?.split(" ")?.[1]
    if (!token) {
        throw new Error("no token")
    }
    const {role = null} = jwt.verify(token ,process.env.JWT_SC)

    if (role !== "admin") {
         throw new Error("you are not admin !")
    }
    req.role = role
    next()

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "You Dont Have Permission",
    });
  }
};
export default isAdmin;
