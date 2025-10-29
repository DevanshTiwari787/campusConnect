import mongoose from 'mongoose';

const WorkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    date: { type: Date, required: true },
    imageUrl: { type: String },
  },
  { _id: false }
);

const ClubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    tagline: { type: String },
    coverImage: { type: String },
    about: { type: String },
    pastWork: [WorkSchema],
    upcomingWork: [WorkSchema],
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

export default mongoose.model('Club', ClubSchema);
