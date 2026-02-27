const mongoose=require('mongoose');
const databaseConnection=async()=>{
    mongoose
    .connect("mongodb://localhost:27017/bookstare")
    .then(()=>{console.log("database connected successfully") 
})
.catch((err)=>{
    console.log("database connection failed",err);
    
})
}
module.exports=databaseConnection;