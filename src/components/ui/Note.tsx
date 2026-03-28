import { Button, Card, CardContent, Typography } from "@mui/material"
import type { NoteObject } from "../../models/note"

interface NoteProps {
  note: NoteObject,
  deleteNote: (id: string) => void
}

const Note = ({ note, deleteNote }: NoteProps) => {
  return (
    <Card sx={{ backgroundColor: note.color }} id={note.id}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-start' }}>
        <Typography color="#fff" variant="h5" component="h5">{note.title}</Typography>
        <Typography color="#fff">{note.details}</Typography>
        <Typography color="#fff">{note.date}</Typography>
        <Button variant="outlined" onClick={() => deleteNote(note.id)}>Delete</Button>
      </CardContent>
    </Card>
  )
}

export default Note
