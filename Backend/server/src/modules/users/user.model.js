import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
        profile: {
      age: Number,
      sex: String,
      heightCm: Number,
      weightKg: Number,
      activityLevel: String,
      goal: String,
    },
    goals: {
      waterMl: { type: Number, default: 2000 },
      steps: { type: Number, default: 8000 },
      exerciseMinutes: { type: Number, default: 30 },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);