import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Comment from "../Models/CommentMd.js";

export const getAllComment = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Comment, req?.query, req?.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

export const getPostComments = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Comment, req?.query, req?.role)
    .addManualFilters({
      postId: req?.params?.id,
    })
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate();
  const executeFeatures = await features.execute();
  return res.status(200).json(executeFeatures);
});

export const createComment = catchAsync(async (req, res, next) => {
  const comment = await Comment.create(req.body);
  return res.status(200).json(comment);
});
