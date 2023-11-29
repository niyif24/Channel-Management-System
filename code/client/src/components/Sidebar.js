import React from 'react';
import {useNavigate} from 'react-router-dom';
import {List, ListItem, Button} from '@mui/material';
import '../styles/sidebar.css';

export function Sidebar() {
    let navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className='w-screen h-screen flex items-center justify-center'>
            <List variant="outlined" className='w-2/3 h-3/4 shadow-lg bg-white flex'>
                <ListItem>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/')}>Dashboard</Button>
                </ListItem>
                <ListItem>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/calendar')}>Calendar</Button>
                </ListItem>
                <ListItem>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/booking')}>Booking</Button>
                </ListItem>
                <ListItem>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/room')}>Room</Button>
                </ListItem>
                <ListItem>
                    <Button className="tab" variant="outlined"
                            onClick={() => handleNavigation('/guest')}>Guest</Button>
                </ListItem>
            </List>
        </div>
    );
}
