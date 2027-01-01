import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    type: { type: String, required: true },
    minutes: { type: Number, required: true },
  },
  { timestamps: true }
);

export const Exercise = mongoose.model('Exercise', schema);