import { Schema, model } from "mongoose";

const NoteSchema = new Schema({
  title: { type: String, require: true },
  content: { type: String, require: true },
  tags: { type: [String], default: [] },
  createdOn: { type: Date, default: new Date().getTime() },
});

export const Note = model("Note", NoteSchema);

// collections named notes --> note documents
