const express=require('express');//!Express framework laa raha hai.
const app=express();
const cors=require('cors')//!Frontend ko backend se data lene dene ke liye allow krt h.

//!Database-connect function import hua.
//!Server start hote hi MongoDB connect ho jaye.
const {dbConnection}=require('./config/db')

require('dotenv').config()//!.env file ke variables load ho gaye.
dbConnection();//!MongoDB connect.

const routing=require('./Router/cntRouter')//!Contact-related routes import kiye.

app.use(cors())

//!express.json() request karta hai ki body me jo bhi data aata hai, usko JSON format me convert kar do."
app.use(express.json());

app.use('/api',routing)//!Sab routes /api ke andar chalenge.

app.get('/',(req, res)=>{
    res.send("Contact Application");
})

app.listen(process.env.PORT,err=>{
    if(err) throw err;
    console.log(`Server is running o port http://localhost:${process.env.PORT}`)
})
