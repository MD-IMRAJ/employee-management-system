//? Schema: define karta hai data structure
//?model: database collection banata hai
const { Schema,model } = require('mongoose');

const cntSchema=new Schema({
    first_name:{
        type:String,
        required:true
    },
    last_name:{
        type:String,
        required:true
    },
    phno:{
        type:Number,
        required:true
    },
    loc:{
        type:String,
        required:true,
        enum:['sim','mobile','mail']
    }
})
module.exports=model("contact",cntSchema);
//?Ye model database me "contacts" collection banata hai.