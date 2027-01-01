import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    count: { type: Number, required: true },
  },
  { timestamps: true }
);
schema.index({ user: 1, date: 1 }, { unique: true });

export const Step = mongoose.model('Step', schema);