import { useState, useEffect } from "react";
import { Layout } from "./Layout";
import serverUrl from "../config/host";
import axios from "axios";

export function Dashboard() {
  const [message, setMessage] = useState(""); // State to store the message

  const getQuote = () => {
    console.log("Fetching quote...");
    axios
      .get("http://" + serverUrl + ":8080/api/tests")
      .then((res) => {
        // if get successful response from api call
        const message = res.data.message;
        setMessage(message); // Set the message in the state
        console.log(message);
      })
      .catch((err) => {
        console.log(err);
        setMessage("Unable to fetch");
      });
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <div className="App">
      <Layout>{message}</Layout>
    </div>
  );
}