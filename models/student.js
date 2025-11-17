const mongoose=require("mongoose");
const studentSchema=mongoose.Schema({
    rollno:String,
    name:String,
    degree:String,
    college:String
});
module.exports=mongoose.model("Student",studentSchema);