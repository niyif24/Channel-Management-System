import axios from "axios";

function App() {
    const getQuote = () => {
        axios.get('https://api.quotable.io/random')
        .then(res => { // if get sucessful response from api call
            console.log(res.data.content) 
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
