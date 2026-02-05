//!mongoose is imported using require method
const mongoose=require('mongoose')

//?Make a async function to handle db connection
exports.dbConnection=async()=>{
//! Finally we can create connection using mongoose.connect (process.env.MONGODB_URL)
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("database connected");

}




