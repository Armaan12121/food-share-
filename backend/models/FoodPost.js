import mongoose from 'mongoose';

const foodPostSchema = new mongoose.Schema({
  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  location: { type: String, required: true },
  expiryTime: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['available', 'accepted', 'completed'], default: 'available' },
  donor: { type: String, required: true },
  acceptedBy: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const FoodPost = mongoose.model('FoodPost', foodPostSchema);

export default FoodPost;
