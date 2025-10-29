import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    joinedClubs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Club' }],
  },
  { timestamps: true }
);

export default mongoose.model('User', UserSchema);
