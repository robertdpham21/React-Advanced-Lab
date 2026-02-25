import React from 'react'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import { Link } from 'react-router-dom'
import { UserContext} from '../UserContext';
import {useContext} from 'react';

const Header = () => {
  const { userName} = useContext(UserContext);

    return (
    <AppBar position="static" className = "header-styling">
        <Toolbar>
        <h1 id="header-cust" style={{ flexGrow: 1}}>Welcome {userName} to the <span id="special">CodeCraft</span> Labs Intranet</h1>
        <nav>
            <ul>    
                <li><Link to="/">Home</Link></li>
                <li><Link to="/employee-management">Employee Management</Link></li>
            </ul>
        </nav>
        </Toolbar>
    </AppBar>
  )
}

export default Header

