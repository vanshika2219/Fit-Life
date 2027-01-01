import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    amountMl: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Hydration = mongoose.model('Hydration', schema);