let serverUrl;

console.log(process.env.LOCAL_HOST);
if (process.env.REACT_APP_LOCAL_HOST && process.env.REACT_APP_LOCAL_HOST == 'true'){
    serverUrl = 'http://localhost:8080'
} else {
    serverUrl = 'https://team-29-project-server.onrender.com'
}

export default serverUrl;