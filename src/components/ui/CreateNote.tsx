import { Box, Button, InputBase, styled, Typography } from '@mui/material';
import { useState } from 'react';
import type { NoteObject } from '../../models/note';
import { v4 as uuidv4 } from 'uuid';
import { TITLE_LIMIT, DETAILS_LIMIT } from '../../constants/constant';

const Container = styled(Box)`
  & {
    display: flex;
    align-items: center;
    gap: 10px;
  }
    & > div {
      padding-right: 30px;
    }
  & > div > input[type='text'] {
    border-bottom: 1px solid #bbb;
    padding:5px;
    width: 300px;
  }
  & > div > input[type='color'] {
    width: 40px;
  }
  & > span {
    position: relative;
    left: -38px;
    font-size: 12px;
    box-shadow: 0 0 5px #aaa;
    padding: 10px 5px;
  }
`

const defaultObj = {
  id: '',
  title: '',
  details: '',
  color: '#545454',
  date: new Date().toLocaleString()
}

interface ICreateNoteProps {
  addNotes: (note: NoteObject) => void
}

const CreateNote = ({ addNotes }: ICreateNoteProps) => {

  const [note, setNote] = useState<NoteObject>(defaultObj);
  const [error, setError] = useState<string>('');

  const onValueChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement, Element>) => {
    if (error) {
      setError('');
    }

    setNote({ ...note, [e.target.name]: e.target.value });
  }

  const onCreateNote = () => {
    if (!note.title || !note.details) {
      setError('All fiels are mandatory!');
      return;
    }
    addNotes({ ...note, id: uuidv4() as string });
    setNote(defaultObj);
  }

  return (
    <Container>
      <InputBase
        value={note.title}
        name='title'
        placeholder='Title'
        onChange={e => onValueChange(e)}
        inputProps={{
          maxLength: TITLE_LIMIT
        }}
      />
      <Box component='span'>{note.title.length}/{TITLE_LIMIT}</Box>
      <InputBase
        value={note.details}
        name='details'
        placeholder='Details'
        onChange={e => onValueChange(e)}
        inputProps={{
          maxLength: DETAILS_LIMIT
        }}
      />
      <Box component='span'>{note.details.length}/{DETAILS_LIMIT}</Box>
      <InputBase
        name='color'
        type='color'
        onChange={e => onValueChange(e)}
      />
      <Button variant="outlined" onClick={onCreateNote}>Create Note</Button>
      {error && <Typography color="error" fontSize="small">{error}</Typography>}
    </Container>
  )
}

export default CreateNote;
