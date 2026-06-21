import Blog from "../modules/blog.model.js";

export const createBlog = async ( req , res ) => {
    const data = req.body;
    if(data.title && data.content) {
        try {
            await Blog.create({
                title : data.title,
                content : data.content
            });
            res.json({
                success: true,
                message : "blog posted successfully"
            })
        } catch(err) {
            res.json({
                success : false,
                message : err.message || "something went wrong"
            })
        }
    } else {
        res.end({
            success : false,
            message : "invalid data"
        })
    }
}

export const fetchUsers = async (req , res)=>{
    try {
        const blogs = await Blog.find();
        res.json({
            success : true,
            data : blogs
        })
    } catch(err) {
        res.json({
            success : false,
            message : err.message || "something went wrong"
        })
    }
}

export const fetchById = async (req , res)=>{
    const id = req.params.id;
    try {
        const blog = await Blog.findById(id);
        res.json({
            success : true,
            data : blog,
            message : "blog fetched successfully"
        })
    } catch (err) {
        res.json({
            succcess : false,
            message : err.message || "something went wrong"
        })
    }
}

export const deleteBlog = async (req , res)=>{
    const id = req.params.id;
    try {
        const blog = await Blog.findById(id)
        if(blog) {
            await Blog.findByIdAndDelete(id)
            res.json({
                success : true,
                message : "blog deleted successfully"
            })
        } else {
            res.json({
                true : true,
                message : "blog does not exist"
            })
        }
    } catch(err){
        res.json({
            success:false,
            message: err.message || "something went wrong"
        })
    }
}

export const updateBlog = async (req , res)=>{
    const id = req.params.id;
    const body = req.body;
    try {
        const blog = await Blog.findById(id).lean();
        if(blog) {
            await Blog.findByIdAndUpdate(id, body)
            res.json({
                success : true,
                message : "blog updated successfully"
            })
        } else {
            res.json({
                success : true,
                message : "blog does not exist"
            })
        }
    } catch(err) {
        res.json({
            success : false,
            message : err.message || "something went wrong"
        })
    }
}