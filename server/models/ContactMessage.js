import mongoose from'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true},subject:{type:String,required:true},message:{type:String,required:true}},{timestamps:{createdAt:true,updatedAt:false}});export default mongoose.models.ContactMessage||mongoose.model('ContactMessage',schema);
