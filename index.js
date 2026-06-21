import express from "express";
import mongoose from "mongoose";
import Blog from "./modules/blog.model.js";
const dbURL = "enter your connection string"

import { createBlog, deleteBlog, fetchById, fetchUsers, updateBlog } from "./controllers/blog.controller.js";
import userRouter from "./routers/blog.routes.js";

const server = express();


server.use(express.json());
server.use(userRouter)

mongoose.connect(dbURL).then(()=>{
    server.listen(3000, ()=>{
        console.log("server started at port 3000")
    })
})




