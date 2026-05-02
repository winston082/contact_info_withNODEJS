import Contact from '../models/contact.model.js';
import mongoose from "mongoose";



export const getContacts=async(req,res)=>{    
    const contacts=await(Contact.find());
    res.render('home',{contacts:contacts});
}


export const getContact=async(req,res)=>{

    const paramId=mongoose.Types.ObjectId.isValid(req.params.id);
    if(!paramId){
        res.render('404',{message:"Invalid Contact Id"});
        return;
    }
    try{
        const contact=await Contact.findById(req.params.id);
        if(!contact){
            res.render('404',{message:"Contact not found"});
            return;
        }
        res.render('show-contact',{contact:contact});
    }catch(error){
        res.render('500',{message:error});
    }
    //ya contact name ak bar bhi likh skty hn
}
   //one another method tu findById is findOne({_id:req.params.id})       const contact=await(Contact.findOne({_id:req.params.id}));
  //another is findById(req.params.id) 

    




export const addContactPage=async(req,res)=>{
    await res.render('add-contact');
}


export const addContact=async(req,res)=>{
    
    //ab ya code tu mongodb ma hota haconst contact = Contact.insertOne({
        // firstName:req.body.firstName,
        // lastName:req.body.lastName,
        // email:req.body.email,
        // phone:req.body.phone,
        // address:req.body.address
    // })

    //ya method hmy mongoose packege provide krta ha or ya smal bhi ha
    await Contact.create(req.body);

res.redirect('/');
}




export const updateContactPage=async(req,res)=>{
     const paramId=mongoose.Types.ObjectId.isValid(req.params.id);
    if(!paramId){
        res.render('404',{message:"Invalid Contact Id"});
        return;
    }
    try{
        const contact=await Contact.findById(req.params.id);
        if(!contact){
            res.render('404',{message:"Contact not found"});
            return;
        }
        res.render('update-contact',{contact:contact});
    }catch(error){
        res.render('500',{message:error});
    }
}


export const updateContact=async(req,res)=>{
     const paramId=mongoose.Types.ObjectId.isValid(req.params.id);
    if(!paramId){
        res.render('404',{message:"Invalid Contact Id"});
        return;
    }
// agr same name na ho tu ya code likhyn ga 
//const {firstName,lastName,email,phone,address}=req.body;
// await contactfindByIdAndUpdate(req.params.id,{
    // firstName:firstName,
    // lastName:lastName,
    // email:email,
    // phone:phone,
    // address:address
// });
//agr name same hoga tu ya likhyn ga
try{
        const contact=await Contact.findByIdAndUpdate(req.params.id,req.body);
        if(!contact){
            res.redirect('/');
            return;
        }
    }catch(error){
        res.render('500',{message:error});
    }
    
    
}



export const deleteContact=async(req,res)=>{
     const paramId=mongoose.Types.ObjectId.isValid(req.params.id);
    if(!paramId){
        res.render('404',{message:"Invalid Contact Id"});
        return;
    }
    try{
        const contact=await Contact.findByIdAndDelete(req.params.id);
        if(!contact){
            res.redirect('/');
            return;
        }
    }catch(error){
        res.render('500',{message:error});
    }
    

}