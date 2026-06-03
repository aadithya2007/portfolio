import mongoose from'mongoose';
const schema=new mongoose.Schema({company:{type:String,required:true},role:{type:String,required:true},description:String,duration:String},{timestamps:true});export default mongoose.models.Experience||mongoose.model('Experience',schema);
