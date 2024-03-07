let serverUrl;

console.log(process.env.LOCAL_HOST);
if (process.env.REACT_APP_LOCAL_HOST && process.env.REACT_APP_LOCAL_HOST == 'true'){
    serverUrl = 'http://localhost:8080'
} else {
    serverUrl = 'http://13.60.11.68:8080'
}

export default serverUrl;