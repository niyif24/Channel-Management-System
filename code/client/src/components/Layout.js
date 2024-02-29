import logo from "../logo.png";
import { Sidebar } from "./Sidebar";
import "../styles/layout.css";
import { useState, useEffect } from "react";
import {Button, Drawer, FormControl, IconButton, useMediaQuery} from "@mui/material";
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseIcon from "@mui/icons-material/Close";

export function Layout({ children }) {
    const [isSidebarVisible, setIsSidebarVisible] = useState(true);
    const isSmallScreen = useMediaQuery('(max-width:900px)');

    const toggleSidebar = () => {
        setIsSidebarVisible(!isSidebarVisible);
    };

    /**
     * Optional： Effect to show sidebar if screen is not small
     */

    // useEffect(() => {
    //     if (!isSmallScreen) {
    //         setIsSidebarVisible(true);
    //     }
    // }, [isSmallScreen]);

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
            </div>
            <div className="Body">
                {isSmallScreen ? (
                    <Drawer
                        open={isSidebarVisible}
                        onClose={toggleSidebar}
                        variant="temporary"
                        // ModalProps={{
                        //     keepMounted: true, // Better open performance on mobile.
                        // }}
                        sx={{
                            width: '300px', // This sets the Drawer's width to 100% of the viewport width
                            '& .MuiDrawer-paper': { width: '300px', boxSizing: 'border-box' }, // This targets the inner Paper component
                        }}
                    >
                        <Button onClick = {toggleSidebar}>
                            <MenuRoundedIcon />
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
