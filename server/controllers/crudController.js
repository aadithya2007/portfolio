export const createCrud=(Model)=>({
 list:async(req,res)=>{const{q,category,page=1,limit=50}=req.query;const filter={};if(category)filter.category=category;if(q)filter.$or=['title','description','content','company','role','name','email','subject'].map(k=>({[k]:{$regex:q,$options:'i'}}));const items=await Model.find(filter).sort({createdAt:-1}).skip((page-1)*limit).limit(Number(limit));res.json(items)},
 getBySlug:async(req,res)=>{const item=await Model.findOne({slug:req.params.slug});if(!item)return res.status(404).json({message:'Not found'});res.json(item)},
 create:async(req,res)=>res.status(201).json(await Model.create(req.body)),
 update:async(req,res)=>{const item=await Model.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Not found'});res.json(item)},
 remove:async(req,res)=>{const item=await Model.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Not found'});res.json({message:'Deleted'})}
});
