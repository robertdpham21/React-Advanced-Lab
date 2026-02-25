import React from 'react'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';

const Footer = (props) => {
  return (
    <AppBar position="static" sx={{ bottom: 0, left: 0, right: 0, backgroundColor: '#cc5500' }}>
    <Toolbar>
        <footer>
         <p>&copy; {props.year} CodeCraft Labs. All rights reserved.</p>
     </footer>
     </Toolbar>
    </AppBar>
  )
}

export default Footer