import { fetchReviewsOfNoteId } from "../noteFetch";
import { Note, NoteRaw } from "../../definitions";

async function getNoteByRaw(raw: NoteRaw): Promise<Note> {
  const reviews = await fetchReviewsOfNoteId(raw.id);
  
  return {
    ...raw,
    reviews,
  };
}