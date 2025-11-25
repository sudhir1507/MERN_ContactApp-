import Contact from "../models/contacts.models.js";
import mongoose from "mongoose";
export const getContacts=async (req,res)=>{
    
    try {
        //  const contacts=await Contact.find()
        const {page=1,limit=5}=req.query
        const options={
            page:parseInt(page),
            limit:parseInt(limit),
        }
      const result=await Contact.paginate({},options)
      return res.render('home',{
        totalDocs:result.totalDocs,
        limit:result.limit,
        totalPages:result.totalPages,
        currentPage:result.page,
        counter:result.pagingCounter,
        hasPrevPage:result.hasPrevPage,
        hasNextPage:result.hasNextPage,
        prevPage:result.prevPage,
        nextPage:result.nextPage,
        contacts:result.docs
      })
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
}
export const getContact=async (req,res)=>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){ //this will check if the id is valid or not using mongoose
       return res.render('404',{message:'Invalid Id'})
    }
    try {
        const contact=await Contact.findById(req.params.id)
        if(!contact) return res.render('404',{message:'Contact Not Found'})
          return res.render('show-contact',{contact})
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
    
}
export const addContactPage=(req,res)=>{
    return res.render('add-contact')
}
export const addContact=async(req,res)=>{
    //this is method of mongodb
    // const contact=await Contact.insertOne({
    //     first_name:req.body.first_name,
    //     last_name:req.body.last_name,
    //     email:req.body.email,
    //     phone:req.body.phone,
    //     address:req.body.address,
    // })
    //this is method of mongoose
    try {
         await Contact.create(req.body)
        return res.redirect('/')
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
   
}
export const updateContactPage=async (req,res)=>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
      return  res.render('404',{message:'Invalid Id'})
    }
    try {
        const contact=await Contact.findById(req.params.id)
        if(!contact) return res.render('404',{message:'Contact Not Found'})
      return  res.render('update-contact',{contact})
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
     
}
export const updateContact= async(req,res)=>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       return res.render('404',{message:'Invalid Id'})
    }
    try {
    const contact=await Contact.findByIdAndUpdate(req.params.id,req.body)
    if(!contact) return res.render('404',{message:'Contact Not Found'})
    return res.redirect("/")        
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
   
}
export const deleteContact=async(req,res)=>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       return res.render('404',{message:'Invalid Id'})
    }
    try {
    const contact=await Contact.findByIdAndDelete(req.params.id)
    if(!contact) return res.render('404',{message:'Contact Not Found'})
    return res.redirect("/")        
    } catch (error) {
        return res.render('500',{message:error}) //in catch we need to return res
    }
}