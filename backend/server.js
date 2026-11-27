import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

const userSchema = new mongoose.Schema({ name: {type:String,required:true}, email:{type:String,required:true,unique:true}, password:{type:String,required:true} }, {timestamps:true});
const productSchema = new mongoose.Schema({ name:String, description:String, price:Number, image:String, category:String }, {timestamps:true});
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);

app.get('/api/health', (_req,res)=>res.json({status:'ok'}));
app.get('/api/products', async (_req,res)=>{
  try { res.json(await Product.find().sort({createdAt:1})); }
  catch { res.status(500).json({message:'Could not load products'}); }
});
app.post('/api/auth/register', async (req,res)=>{
  try {
    const {name,email,password}=req.body;
    if(!name?.trim() || !email?.trim() || !password || password.length<6)
      return res.status(400).json({message:'Name, email and password (6+ characters) are required.'});
    if(await User.findOne({email:email.toLowerCase()})) return res.status(409).json({message:'Email already registered.'});
    const user=await User.create({name:name.trim(),email:email.toLowerCase(),password:await bcrypt.hash(password,10)});
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
    res.status(201).json({token,user:{id:user._id,name:user.name,email:user.email}});
  } catch { res.status(500).json({message:'Registration failed.'}); }
});
app.post('/api/auth/login', async (req,res)=>{
  try {
    const {email,password}=req.body;
    const user=await User.findOne({email:email?.toLowerCase()});
    if(!user || !(await bcrypt.compare(password||'',user.password))) return res.status(401).json({message:'Invalid email or password.'});
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
    res.json({token,user:{id:user._id,name:user.name,email:user.email}});
  } catch { res.status(500).json({message:'Login failed.'}); }
});
const auth=(req,res,next)=>{
  const token=req.headers.authorization?.replace(/^Bearer\s+/,'');
  if(!token) return res.status(401).json({message:'Please sign in.'});
  try { req.user=jwt.verify(token,process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({message:'Session expired. Sign in again.'}); }
};
app.get('/api/auth/me',auth,async(req,res)=>{
  const user=await User.findById(req.user.id).select('-password');
  if(!user) return res.status(404).json({message:'User not found'});
  res.json(user);
});
app.use((req,res)=>res.status(404).json({message:'Route not found'}));

const port=process.env.PORT||5000;
if(!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error('Set MONGODB_URI and JWT_SECRET in backend .env'); process.exit(1);
}
mongoose.connect(process.env.MONGODB_URI).then(async()=>{
  console.log('Connected to MongoDB');
  if(process.env.SEED_DEMO==='true' && await Product.countDocuments()===0) {
    await Product.insertMany([
      {name:'Wireless Headphones',description:'Comfortable everyday audio with rich sound.',price:2499,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30b?auto=format&fit=crop&w=800&q=80',category:'Electronics'},
      {name:'Smart Watch',description:'A clean, modern companion for your daily routine.',price:3999,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',category:'Electronics'},
      {name:'Backpack',description:'Durable backpack for school, travel and work.',price:1599,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',category:'Accessories'},
      {name:'Running Shoes',description:'Lightweight shoes designed for everyday movement.',price:2999,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',category:'Fashion'},
      {name:'Sunglasses',description:'Classic frame with a timeless style.',price:999,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',category:'Fashion'},
      {name:'Desk Lamp',description:'Minimal lamp to brighten your workspace.',price:1299,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',category:'Home'}
    ]);
    console.log('Demo products inserted');
  }
  app.listen(port,()=>console.log(`API listening on ${port}`));
}).catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1);});
