import express from "express";
const app=express()
import ContactRoutes from "./routes/contact.routes.js";
import { connectDB } from "./config/database.js";

const PORT=process.env.PORT
//databse connection
connectDB()
//middleware
app.set("view engine",'ejs')
app.use(express.urlencoded({extended:false}))
app.use(express.static('public'))

//Routes
app.use('/',ContactRoutes)
app.listen(PORT,()=>{
    console.log(`server started successfully on port ${PORT}`);    
})