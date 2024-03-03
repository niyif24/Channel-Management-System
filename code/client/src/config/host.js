let serverUrl;

console.log(process.env.LOCAL_HOST);
if (process.env.REACT_APP_LOCAL_HOST && process.env.REACT_APP_LOCAL_HOST == 'true'){
    serverUrl = 'localhost'
} else {
    serverUrl = '13.60.11.68'
}

export default serverUrl;