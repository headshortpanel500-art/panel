import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  hwid: { type: [String], default: [] }, // একাধিক HWID সেভ করার জন্য Array
  maxWindows: { type: Number, default: 1 }, // ১, ২ বা ৯৯৯ (Unlimited)
  expiry: { type: Date, required: true },
  isBanned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);