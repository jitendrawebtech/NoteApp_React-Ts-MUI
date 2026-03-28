import { Box } from '@mui/material';
import './App.css';
import Header from './components/layouts/Header';
import CreateNote from './components/ui/CreateNote';
import Notes from './components/ui/Notes';
import { useEffect, useState } from 'react';
import type { NoteObject } from './models/note';

function App() {

  const [notes, setNotes] = useState<NoteObject[]>([]);

  useEffect(() => {
    if (sessionStorage.getItem('notes')) {
      setNotes(JSON.parse(sessionStorage.getItem('notes') as string));
    }
  }, [])

  const addNotes = (note: NoteObject) => {
    setNotes([note, ...notes]);
    sessionStorage.setItem('notes', JSON.stringify([note, ...notes]));
  }

  const deleteNote = (id: string) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    sessionStorage.setItem('notes', JSON.stringify(updatedNotes));
  }

  return (
    <>
      <Header />

      <Box padding='20px'>
        <CreateNote addNotes={addNotes} />
        <Notes notes={notes} deleteNote={deleteNote} />
      </Box>
    </>
  )
}

export default App
