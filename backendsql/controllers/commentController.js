import { broadcast } from "../app.js";
import prisma from "../db.js";

// Create a comment
export const createComment = async (req, res) => {
    const { postId, userId, content } = req.body;

    try {
        const comment = await prisma.comment.create({
            data: {
                content,
                post: { connect: { id: Number(postId) } },
                author: userId ? { connect: { id: Number(userId) } } : undefined,
            },
            include: {
                author: { select: { id: true, name: true, email: true } },
            },
        });
        
        broadcast({type: "New_Comment", comment})

        res.status(201).json(comment);

        // console.log(comment)

    } catch (error) {
        console.error("Create comment error:", error);
        res.status(500).json({ error: "Failed to create comment" });
    }
};

// Get comments by post
export const getCommentsByPost = async (req, res) => {
    const { postId } = req.params;

    try {
        const comments = await prisma.comment.findMany({
            where: { postId: Number(postId) },
            include: {
                author: { select: { id: true, name: true, email: true } },
            },
            orderBy: { createdAt: "desc" },
        });

        res.status(200).json(comments);

        console.log(comments)

    } catch (error) {
        console.error("Get comments error:", error);
        res.status(500).json({ error: "Failed to fetch comments" });
    }
};

// Delete comment
export const deleteComment = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedComment = await prisma.comment.delete({
            where: { id: Number(id) },
            include: {
                author: { select: { id: true, name: true, email: true } },
            },
        });

        broadcast({type: "Delete_Comment", commentId: deleteComment.id})

        res.status(200).json(deletedComment);

    } catch (error) {
        console.error("Delete comment error:", error);
        res.status(500).json({ error: "Failed to delete comment" });
    }
};



// import prisma from "../db.js";

// export const createComment = async (req, res)=>{
//     const {postId, userId, content} = req.body;

//     try {
//         const comment = await prisma.comment.create({
//             data:{
//                 content,
//                 post: {connect: {id:postId}},
//                 author: {connect: {id:userId}},
//             }
//         })

//         res.status(201).json(comment);
        
//     } catch (error) {
//         console.error("Create comment error:", error );
//         res.status(500).json({error:"Failed to create comment"})
        
//     }

// }


// export const getCommentsByPost = async (req, res)=>{
//     const {postId}= req.params;

//     try {
//         const comments = await prisma.comment.findMany({
//             where: {postId: Number(postId)},
//             include: {
//                 author: { select: {id: true, name:true, email:true}}

//             },
//             orderBy: {createdAt: "desc"},
//         })

//         res.status(200).json(comments)
//     } catch (error) {
//         console.error("Get comments error:", error)
//         res.status(500).json({error: "Failed to fetch comments"})
        
//     }
// }

// export const deleteComment = async (req, res)=>{
//     const {id}= req.params;

//     try {
//         const deletedComment = await prisma.comment.delete({
//       where: { id: Number(id) },
//       include: {
//         author: { select: { id: true, name: true, email: true } },
//       },
//     });

//     res.status(200).json(deletedComment);
//     } catch (error) {
//         console.error("Delete comment error: ", error)
//         res.status(500).json({error:"Failed to delete comment"})
        
//     }
// }