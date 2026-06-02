import mongoose from 'mongoose';
const certificationSchema = new mongoose.Schema({ title:{type:String,required:true,index:true}, issuer:{type:String,required:true}, image:{type:mongoose.Schema.Types.ObjectId}, date:{type:String,required:true} },{timestamps:true});
export const Certification = mongoose.model('Certification', certificationSchema);
