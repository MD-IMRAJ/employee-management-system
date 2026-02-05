//! First we import model schema to perform CRUD etc...
const cntSchema=require('../model/contactSchema')

exports.createContact=async(req,res)=>{
    let payload=req.body//! me frontend se aaya data hai
    await cntSchema.create(payload)//!Tum create() se save kar dete ho us data ko.
    res.status(200).json({success:true, message:'contact saved Successfully'})//!Response bhej dete ho
}


exports.allContacts=async(req,res)=>{
    let payload=await cntSchema.find()//!It fetches all data from the database.
    res.status(200).json({success:true, message:'contact Fetch Successfully',payload})
}
exports.singleContact =async (req, res)=>{
    let payload=await cntSchema.findOne({//!It fetches only one data from the database.
        _id:req.params.id//!ka matlab hai ki database me us record ko dhundo jiska ID URL me aaya hua ID ho.
    });
    res.status(200).json({sucess:true, message:"single COntact Fetch Successfully",payload});
};

exports.updateContact=async(req, res)=>{
    let payload=req.body;
    await cntSchema.updateOne({_id:req.params.id},{$set:payload});
    res.status(200).json({sucess:true,message:"Contact Updated Sucessfully",payload,});
};

exports.deleteContact=async (req, res)=>{
    let payload = await cntSchema.deleteOne({
        _id:req.params.id
    });
    res.status(200).json({
        success:true,
        message: "Single Contact deleted Successfully",
        payload,
    })
}