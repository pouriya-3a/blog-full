import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Category from "../Models/CategoryMd.js";
import Post from "../Models/PostMd.js";

export const getAllCategory = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Category, req?.query, req?.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

export const getOneCategory = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Category, req?.query, req?.role)
    .addManualFilters({
      _id: req?.params?.id,
    })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json({...executeFeatures , data : executeFeatures.data.at(0)});
});

export const createCategory = catchAsync(async (req, res, next) => {
  const { title = null, icon = null } = req.body;
  if (!title) {
    return next(new HandleERROR("title is requierd !"));
  }
  const category = await Category.create({
    title,
    icon,
  });
  return res.status(200).json(category);
});

export const updateCategory = catchAsync(async (req, res, next) => {
  const updatedCategory = await Category.findByIdAndUpdate(req.params?.id, req.body, {
    new: true,
    runValidators: true,
  });
  return res.status(200).json({
    success: true,
    data: updatedCategory,
  });
});
export const removeCategory = catchAsync(async (req, res, next) => {
  const posts = Post.find({ categoryId: req.params.id });
  console.log(posts)
  if (posts?.length > 0) {
    return next(new HandleERROR("category have posts !", 422));
  }
  const removedCategory = await Category.findByIdAndDelete(req.params?.id);
  return res.status(200).json({
    success: true,
    message: "category removed successfully",
  });
});
