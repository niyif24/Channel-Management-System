import { createContext, useContext, useState, useEffect } from "react";
import Axios from "axios";
import serverUrl from "../config/host";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  Axios.defaults.withCredentials = true;
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [usernameSession, setUsernameSession] = useState("");
  const [roleSession, setRoleSession] = useState("");

  useEffect(() => {
    Axios.get("http://" + serverUrl + ":8080/api/login/getSession")
      .then((res) => {
        console.log("this", res);
        if (res.status === 200) {
          setAuthenticated(true);
          setUsernameSession(res.data.username);
          setRoleSession(res.data.role);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        usernameSession,
        roleSession,
        setAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
