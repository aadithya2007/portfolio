import mongoose from'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},category:{type:String,required:true,index:true},level:{type:Number,min:0,max:100,default:70}},{timestamps:true});export default mongoose.models.Skill||mongoose.model('Skill',schema);
