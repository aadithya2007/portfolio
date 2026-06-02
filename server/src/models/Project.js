import mongoose from 'mongoose';
const projectSchema = new mongoose.Schema({ title:{type:String,required:true,index:true}, description:{type:String,required:true}, images:[{type:mongoose.Schema.Types.ObjectId}], technologies:[String], githubLink:String, liveLink:String, category:{type:String,enum:['Frontend','Backend','Full Stack','Cloud'],default:'Full Stack'}, features:[String], architecture:String, challenges:[String], outcomes:String },{timestamps:true});
projectSchema.index({ title:'text', description:'text', technologies:'text', category:'text' });
export const Project = mongoose.model('Project', projectSchema);
