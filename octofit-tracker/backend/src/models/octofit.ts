import mongoose, { Document, Schema } from 'mongoose';

export interface UserDocument extends Document {
  name: string;
  email: string;
  role: string;
  points: number;
  teamId?: string;
}

export interface TeamDocument extends Document {
  name: string;
  captain: string;
  points: number;
  members: string[];
}

export interface ActivityDocument extends Document {
  userId: string;
  type: string;
  duration: number;
  distance: number;
  notes: string;
}

export interface LeaderboardEntryDocument extends Document {
  userId: string;
  name: string;
  points: number;
  rank: number;
}

export interface WorkoutDocument extends Document {
  title: string;
  focus: string;
  duration: number;
  difficulty: string;
}

const userSchema = new Schema<UserDocument>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, unique: true },
  role: { type: String, default: 'student' },
  points: { type: Number, default: 0 },
  teamId: { type: String },
}, { timestamps: true });

const teamSchema = new Schema<TeamDocument>({
  name: { type: String, required: true, trim: true },
  captain: { type: String, required: true, trim: true },
  points: { type: Number, default: 0 },
  members: { type: [String], default: [] },
}, { timestamps: true });

const activitySchema = new Schema<ActivityDocument>({
  userId: { type: String, required: true },
  type: { type: String, required: true, trim: true },
  duration: { type: Number, default: 0 },
  distance: { type: Number, default: 0 },
  notes: { type: String, default: '' },
}, { timestamps: true });

const leaderboardEntrySchema = new Schema<LeaderboardEntryDocument>({
  userId: { type: String, required: true },
  name: { type: String, required: true, trim: true },
  points: { type: Number, default: 0 },
  rank: { type: Number, default: 1 },
}, { timestamps: true });

const workoutSchema = new Schema<WorkoutDocument>({
  title: { type: String, required: true, trim: true },
  focus: { type: String, required: true, trim: true },
  duration: { type: Number, default: 30 },
  difficulty: { type: String, default: 'beginner' },
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model<UserDocument>('User', userSchema);
export const Team = mongoose.models.Team || mongoose.model<TeamDocument>('Team', teamSchema);
export const Activity = mongoose.models.Activity || mongoose.model<ActivityDocument>('Activity', activitySchema);
export const LeaderboardEntry = mongoose.models.LeaderboardEntry || mongoose.model<LeaderboardEntryDocument>('LeaderboardEntry', leaderboardEntrySchema);
export const Workout = mongoose.models.Workout || mongoose.model<WorkoutDocument>('Workout', workoutSchema);
