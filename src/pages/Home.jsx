import React, { useContext, useRef } from 'react'
import Section1 from '../components/Section1';
import Section2 from '../components/Section2';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { UserContext } from '../UserContext';

const Home = () => {
    const { updateName } = useContext(UserContext);
    const inputRef = useRef();

    const handleUpdate = () => {
        const newValue = inputRef.current.value;
        if (newValue) {
            updateName(newValue);
        }
    };

  return (
    <>
        <Section1/>
        <Section2/>
        <div style={{ margin: '20px' }}>
            <TextField 
                label="Enter name" 
                size="small" 
                variant="outlined" 
                inputRef={inputRef} 
                sx={{ backgroundColor: 'white' }}
            />
            <Button 
                variant="contained" 
                onClick={handleUpdate} 
                style={{ marginLeft: '10px' }}
            >
                UPDATE HEADER
            </Button>
        </div>
    </>
  )
}

export default Home