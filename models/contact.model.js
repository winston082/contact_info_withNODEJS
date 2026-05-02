import mongoose from 'mongoose';

const contactSchema=new mongoose.Schema({
    firstName:{
        type: String,
        required: true
    },
    lastName:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    phone:{
        type: String,
        required: true
    },
    address:{
        type:String
    }

})



const contact=mongoose.model('Contact',contactSchema);

export default contact;