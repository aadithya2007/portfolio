import mongoose from 'mongoose';
const blogSchema = new mongoose.Schema({ title:{type:String,required:true,index:true}, content:{type:String,required:true}, thumbnail:{type:mongoose.Schema.Types.ObjectId}, category:{type:String,required:true}, readTime:Number },{timestamps:true});
blogSchema.pre('save', function(next){ this.readTime=Math.max(1,Math.ceil((this.content||'').split(/\s+/).length/220)); next(); });
blogSchema.index({ title:'text', content:'text', category:'text' });
export const Blog = mongoose.model('Blog', blogSchema);
