import mongoose from 'mongoose';
const skillSchema = new mongoose.Schema({ name:{type:String,required:true,index:true}, percentage:{type:Number,min:0,max:100,default:80}, category:{type:String,enum:['Frontend','Backend','Database','Tools'],required:true} },{timestamps:true});
export const Skill = mongoose.model('Skill', skillSchema);
