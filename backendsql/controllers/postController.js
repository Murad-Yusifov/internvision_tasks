import prisma from "../db.js";

// Create a post
export const createPost = async (req, res) => {
  const { userId, title, content } = req.body;

  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        author: { connect: { id: Number(userId) } },
      },
      include: {
        author: { select: { id: true, name: true, email: true } },
      },
    });

    res.status(201).json(post);
  } catch (error) {
    console.error("Create post error:", error);
    res.status(500).json({ error: "Failed to create post" });
  }
};

// Get all posts (with pagination)
export const getPosts = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = 10;
  const skip = (page - 1) * limit;

  try {
    const posts = await prisma.post.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
      include: {
        author: { select: { id: true, name: true, email: true } },
        comments: true,
      },
    });

    res.status(200).json(posts);
  } catch (error) {
    console.error("Get posts error:", error);
    res.status(500).json({ error: "Failed to fetch posts" });
  }
};

// Get single post by ID
export const getPostById = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
      include: {
        author: { select: { id: true, name: true, email: true } },
        comments: { include: { author: { select: { id: true, name: true } } } },
      },
    });

    if (!post) return res.status(404).json({ error: "Post not found" });
    res.json(post);
  } catch (error) {
    console.error("Get post by ID error:", error);
    res.status(500).json({ error: "Failed to fetch post" });
  }
};

// Update post
export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  try {
    const updatedPost = await prisma.post.update({
      where: { id: Number(id) },
      data: { title, content },
      include: { author: { select: { id: true, name: true } } },
    });

    res.json(updatedPost);
  } catch (error) {
    console.error("Update post error:", error);
    res.status(500).json({ error: "Failed to update post" });
  }
};

// Delete post
export const deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.post.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Delete post error:", error);
    res.status(500).json({ error: "Failed to delete post" });
  }
};



// import prisma from "../db.js";


// export const createPost = async (req, res)=>{
//     const {userId, title, content}= req.body;

//     try {
//         const post = await prisma.post.create({
//             data:{
//                 title,
//                 content,
//                 userId: Number(userId),
//             }
//         })

//         res.status(201).json(post)
        
//     } catch (error) {
//         console.error("Create post error: ", error)
//         res.status(500).json({error:"Failed to  create post"})
        
//     }
// }

// export const getPosts = async (req, res)=>{
//    const page = Math.max(1, parseInt(req.query.page) || 1);
//     const limit = 10;
//     const skip = (page -1 )*limit;

//     try {
//         const posts = await prisma.post.findMany({
//             skip,
//             take:limit,
//             orderBy: {createdAt: "desc"},
//             include: {
//                 author: {select: {id:true, name:true, email:true}},
//                 comments: true,
//             }
//         })

//         res.json(posts)
        
//     } catch (error) {
//         console.error("Get post error: ", error)
//         res.status(500).json({error: "Failed to fetch posts"})
        
//     }
// }

// export const getPostById = async (req, res)=>{
//     const {id}= req.params;

//     try {
//         const post = await prisma.post.findUnique({
//             where: {id: Number(id)},
//              include: {
//                 author: {select: {id:true, name:true, email:true}},
//                 comments: {
//                     include: {
//                         auther: {select: {id:true, name:true, email:true}}

//                     },
//                     orderBy: {createdAt: "desc"}
//                 }
//              }
//         })

//         if (!post) return res.status(404).json({error: "Post not found"})

//             res.json(post)
        
//     } catch (error) {
//         console.error("Get posy by error: ", error)
//         res.status(500).json({error: "Failed to fetch post"})
        
//     }
// }

// export const updatePost = async (req, res)=>{
//     const {id}= req.params;
//     const {title, content} = req.body;

//     try {
//         const post = await prisma.post.update({
//             where: {id: Number(id)},
//             data: {title, content},
//         })

//         res.json(post)
        
//     } catch (error) {
//         console.error("UPdate post error: ", error)
//         res.status(500).json({error: "Failed to update post"})
        
//     }
// }

// export const deletePost = async(req, res)=>{
//     const {id} = req.params;

//     try {
//         await prisma.post.delete({
//             where: {id:Number(id)},
//         })
        
//         res.json({message: "Post deleted successfully"})
//     } catch (error) {
//         console.error("Delete post error: ", error)
//         res.status(500).json({error: "Failed to delete post"})
        
//     }
// }