import mongoose from "mongoose";

export const commentScheme = new mongoose.Schema({
    post:       {type:String, required:true},
    author:     {type:mongoose.Schema.Types.ObjectId,ref:"User", required:true},
    content:    {type:String, required:true},
    parent:     {type:mongoose.Schema.Types.ObjectId, ref:"Comment", default:null},

}, {timestamps:true})

const commentModel = mongoose.model("Comment", commentScheme)

export default commentModel


// import mongoose from "mongoose";

// const CommentSchema = new mongoose.Schema({
//   post: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
//   author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   content: { type: String, required: true },
//   parent: { type: mongoose.Schema.Types.ObjectId, ref: "Comment", default: null }, // nested
// }, { timestamps: true });

// export default mongoose.model("Comment", CommentSchema);