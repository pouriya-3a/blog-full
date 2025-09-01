import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../Models/UserMd.js";

export const login = catchAsync(async (req, res, next) => {
  const { username = null, password = null } = req.body;
  if (!username || !password) {
    return next(new HandleERROR("username and password is requierd !", 422));
  }
  const user = await User.findOne({ username });
  if (!user) {
    return next(new HandleERROR("username or password is wrong !", 404));
  }
  const checkPass = bcryptjs.compareSync(password, user?.password);
  if (!checkPass) {
    return next(new HandleERROR("username or password is incorrect", 422));
  }
  const token = jwt.sign({ id: user?._id, role: user?.role }, process.env.JWT_SC);
  return res.status(200).json({
    suceess: true,
    message: "user logged in successfully !",
    data: {
      token,
      user: {
        username: user?.username,
        role: user?.role,
        id: user?._id,
      },
    },
  });
});

export const register = catchAsync(async (req, res, next) => {
  const { username = null, password = null } = req.body;
  if (!username || !password) {
    return next(new HandleERROR("username and password is requierd !", 422));
  }
  const hashPass = bcryptjs.hashSync(password, 10);
  await User.create({
    username,
    password: hashPass,
    role: "user",
  });

  return res.status(200).json({
    suceess: true,
    message: "user Created Successfully",
  });
});
