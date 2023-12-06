import axios from "axios";

function App() {
    const getQuote = () => {
        axios.get('http://localhost:8080/api/data')
        .then(res => { // if get sucessful response from api call
            console.log(res.data.message)
        }).catch(err=> {
            console.log(err)
        })
    }

    return (
        <div className="App">
            <button onClick={getQuote}>Get Quote</button>
        </div>
    );
}

export default App;
