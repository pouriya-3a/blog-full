import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Post from "../Models/PostMd.js";

export const getAllPost = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Post, req?.query, req?.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

export const getOnePost = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Post, req?.query, req?.role)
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

export const createPost = catchAsync(async (req, res, next) => {
  const { title = null, description = null, image = null, categoryId = null } = req.body;
  if (!title || !description || !image || !categoryId) {
    return next(new HandleERROR("send all requrds !" , 422));
  }
  const post = await Post.create({
    title,
    description,
    image,
    categoryId,
  });
  return res.status(200).json(post);
});

export const updatePost = catchAsync(async (req, res, next) => {
  const updatedPost = await Post.findByIdAndUpdate(req.params?.id, req.body, {
    new: true,
    runValidators: true,
  });
  return res.status(200).json({
    success: true,
    data: updatedPost,
  });
});
export const removePost = catchAsync(async (req, res, next) => {
  const removedPost = await Post.findByIdAndDelete(req.params?.id);
  return res.status(200).json({
    success: true,
    message: "post removed successfully",
  });
});
