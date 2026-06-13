import { Document, model, Schema } from "mongoose";

export interface PlayerDocument extends Document {
  name: string;
  position?: string;
  team?: string;
  age?: number;
}

const playerSchema = new Schema<PlayerDocument>(
  {
    name: { type: String, required: true },
    position: { type: String },
    team: { type: String },
    age: { type: Number, min: 0 },
  },
  {
    timestamps: true,
  },
);

export const Player = model<PlayerDocument>("Player", playerSchema);
