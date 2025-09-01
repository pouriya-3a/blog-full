import mongoose from "mongoose";

const commentsSchema = new mongoose.Schema({
  postId: {
    type: mongoose.Schema.ObjectId,
    ref: "Post",
    required: [true, "comment post is require"],
  },
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: [true, "user who commented is require"],
  },
  content: {
    type: String,
    required : [true , "comment content is requierd"] ,
    minLength : [5 , 'comment at least must be 5 char']
  },
} , { timestamps : true });
const Comment = mongoose.model("Comment" , commentsSchema)
export default Comment
