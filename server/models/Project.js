import mongoose from'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},description:String,techStack:[String],github:String,demo:String,features:[String]},{timestamps:true});export default mongoose.models.Project||mongoose.model('Project',schema);
