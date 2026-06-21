import express from "express"
import { createBlog, deleteBlog, fetchById, fetchUsers, updateBlog } from "../controllers/blog.controller.js";

const userRouter = express.Router()

userRouter.post("/blogs", createBlog)

userRouter.get("/blogs", fetchUsers)

userRouter.get("/blog/:id", fetchById);

userRouter.patch("/blog/:id", updateBlog)

userRouter.delete("/blog/:id", deleteBlog)

export default userRouter;



