import mongoose from "mongoose";
const postSchema = new mongoose.Schema({
    title : {
        type : String ,
        required : [true , 'post title is requierd'],
        minLength : [5 , 'post title need to be at least 5 char']
    },
    description : {
        type : String ,
        required : [true , 'post description is requierd'],
        minLength : [20 , 'post description need to be at least 20 char']
    },
    image : {
        type : String ,
    },
    categoryId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Category' ,
        required : [true , 'post category is requierd']
    }
})
const Post = mongoose.model("Post" , postSchema)
export default Post 