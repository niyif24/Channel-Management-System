import logo from "../logo.png";
import { Sidebar } from "./Sidebar";
import "../styles/layout.css";
import { useAuth, AuthProvider } from "../auth/AuthProvider.js";
import Axios from "axios";
import { useState, useEffect } from "react";
import {Button, Drawer, FormControl, IconButton, useMediaQuery} from "@mui/material";
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';


export function Layout({ children }) {
  const { isAuthenticated, usernameSession, roleSession } = useAuth();
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
    const isSmallScreen = useMediaQuery('(max-width:900px)');

    const toggleSidebar = () => {
        setIsSidebarVisible(!isSidebarVisible);
    };

    const handleLogOut = () => {
      Axios.get("http://localhost:8080/api/login/logout")
        .then((res) => {
          console.log(res);
          window.location = "/login";
        })
        .catch((err) => {
          console.log(err);
        });
    };

    useEffect(() => {
        if (isSmallScreen && isSidebarVisible) {
            setIsSidebarVisible(false);
        } else if (!isSmallScreen && !isSidebarVisible) {
            setIsSidebarVisible(true);
        }
    }, [isSmallScreen]);


    return (
        <div className="App">
            <div className="HeadBar">
                <div className="headbar-item">
                    <FormControl style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                        <IconButton onClick={toggleSidebar} >
                            <MenuRoundedIcon />
                        </IconButton>
                        <div style={{ width: '1px', height: '20px', backgroundColor: 'rgba(0, 0, 0, 0.5)', margin: '0 15px 0 10px', borderRadius: '5px' }}></div>
                        <img src={logo} className="App-logo" alt="logo" />
                    </FormControl>
                </div>
                <div>
          <span>Hello, {usernameSession} </span>
          <button onClick={handleLogOut}>Log Out</button>
        </div>
            </div>
            <div className="Body">
                {isSmallScreen ? (
                    <Drawer
                        open={isSidebarVisible}
                        onClose={toggleSidebar}
                        variant="temporary"
                        ModalProps={{
                            keepMounted: true, // Better open performance on mobile.
                        }}
                        transitionDuration={0}
                        sx={{
                            '& .MuiDrawer-paper': { width: '100%', boxSizing: 'border-box' }, // This targets the inner Paper component
                        }}
                    >
                        <Button onClick = {toggleSidebar}>
                            <CloseRoundedIcon />
                        </Button>
                        <Sidebar />
                    </Drawer>
                ) : (
                    isSidebarVisible ? (
                        <div className="Sidebar">
                            <Sidebar />
                        </div>
                    ) : null
                )}
                <div className="MainContent">
                    {children}
                </div>
            </div>
        </div>
    );
}
