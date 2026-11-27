import 'dotenv/config';
import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:String,description:String,price:Number,image:String,category:String});
const Product=mongoose.model('Product',schema);
await mongoose.connect(process.env.MONGODB_URI);
await Product.deleteMany({});
await Product.insertMany([
{name:'Wireless Headphones',description:'Comfortable everyday audio with rich sound.',price:2499,image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30b?auto=format&fit=crop&w=800&q=80',category:'Electronics'},
{name:'Smart Watch',description:'A clean, modern companion for your daily routine.',price:3999,image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',category:'Electronics'},
{name:'Backpack',description:'Durable backpack for school, travel and work.',price:1599,image:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',category:'Accessories'},
{name:'Running Shoes',description:'Lightweight shoes designed for everyday movement.',price:2999,image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',category:'Fashion'},
{name:'Sunglasses',description:'Classic frame with a timeless style.',price:999,image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',category:'Fashion'},
{name:'Desk Lamp',description:'Minimal lamp to brighten your workspace.',price:1299,image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',category:'Home'}
]);
console.log('Seeded products'); await mongoose.disconnect();
