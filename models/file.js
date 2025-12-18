const mongoose=require('mongoose');
const FileSchema=new mongoose.Schema({
    Url:{
        type:String,
        required:true,
    },
    Public_id:{
        type:String,
        required:true
    },
    Uploaded_By:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
})

const file=mongoose.Model('file',FileSchema);
module.exports=file;