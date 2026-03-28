import { Box, Typography } from "@mui/material"
import type { NoteObject } from "../../models/note"
import Note from "./Note"

interface NotesProps {
  notes: NoteObject[],
  deleteNote: (id: string) => void
}

const Notes = ({ notes, deleteNote }: NotesProps) => {
  return (
    <Box>
      <Typography variant="h4" sx={{ marginTop: '15px', marginBottom: '15px' }}>Notes</Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: 'repeat(4, 1fr)', gap: "20px" }}>
        {
          notes.map((note, i) => (
            <Note note={note} deleteNote={deleteNote} key={i} />
          ))
        }
      </Box>
    </Box>
  )
}

export default Notes
