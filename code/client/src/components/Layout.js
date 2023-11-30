import logo from "../logo.png";
import {Sidebar} from "./Sidebar";
import "../styles/layout.css";

export function Layout({children}) {
    return (
        <div className="App">
            <div className="HeadBar">
                <div className="headbar-item">
                    <img src={logo} className="App-logo" alt="logo"/>
                </div>
                <div className="headbar-item">
                    <div className="title">
                        Hotel Management System
                    </div>
                </div>
            </div>
            <div className="Body">
                <div className="Sidebar">
                    <Sidebar/>
                </div>
                <div className="MainContent">
                    {children}
                </div>
            </div>
        </div>
    );
}
