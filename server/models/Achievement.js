import mongoose from'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},description:String,year:String},{timestamps:true});export default mongoose.models.Achievement||mongoose.model('Achievement',schema);
