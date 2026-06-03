import mongoose from'mongoose';import slugify from'slugify';
const schema=new mongoose.Schema({title:{type:String,required:true},slug:{type:String,unique:true,index:true},content:{type:String,required:true},tags:[String],category:{type:String,index:true}},{timestamps:true});
schema.pre('validate',function(next){if(!this.slug&&this.title)this.slug=slugify(this.title,{lower:true,strict:true});next();});export default mongoose.models.Blog||mongoose.model('Blog',schema);
