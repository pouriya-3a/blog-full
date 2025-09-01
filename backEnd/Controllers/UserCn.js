import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import User from "../Models/UserMd.js";

export const getAllUser = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(User, req?.query, req?.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

export const getOneUser = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(User, req?.query, req?.role)
    .addManualFilters(req?.role == "admin" ? {} : { _id: req?.params?.id })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

// export const updateUser = catchAsync(async (req, res, next) => {
//   const updatedUser = await User.findByIdAndUpdate(
//     req.params?.id,
//     { ...req?.body, role: req?.role },
//     {
//       new: true,
//       runValidators: true,
//     }
//   );
//   return res.status(200).json({
//     success: true,
//     data: updatedUser,
//   });
// });
