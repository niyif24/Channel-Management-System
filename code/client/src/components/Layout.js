import logo from "../logo.png";
import { Sidebar } from "./Sidebar";
import "../styles/layout.css";
import { useAuth, AuthProvider } from "../auth/AuthProvider.js";
import Axios from "axios";

export function Layout({ children }) {
  const { isAuthenticated, usernameSession, roleSession } = useAuth();

  const handleLogOut = () => {
    Axios.get("http://localhost:8080/api/login/logout")
        .then((res) => {
            console.log(res);
            window.location = "/login";
        })
        .catch((err) => {
            console.log(err);
        });
    }

  return (
    <div className="App">
      <div className="HeadBar">
        <div className="headbar-item">
          <img src={logo} className="App-logo" alt="logo" />
        </div>
        <div className="headbar-item">
          <div className="title">Hotel Management System</div>
        </div>
        <div>
          <span>Hello, {usernameSession} </span>
          <button onClick={handleLogOut}>Log Out</button>
        </div>
      </div>
      <div className="Body">
        <div className="Sidebar">
          <Sidebar />
        </div>
        <div className="MainContent">{children}</div>
      </div>
    </div>
  );
}
