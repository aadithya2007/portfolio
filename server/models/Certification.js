import mongoose from'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},issuer:String,year:String},{timestamps:true});export default mongoose.models.Certification||mongoose.model('Certification',schema);
