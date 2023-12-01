import {Layout} from "./Layout";
import axios from 'axios';

// export function Dashboard() {
//     return (
//         <div className='App'>
//             <Layout>
//                 Hello from Dashboard.
//             </Layout>
//         </div>
//     )
// }
function App() {
    const getQuote = () => {
        axios.get('https://api.quoteable.io/random').then(response => {

        })
    }
    return (
        <div className='App'>
            <Layout>
                Hello from Dashboard.
            </Layout>
        </div>
    )
    //https://www.youtube.com/watch?v=bMRrSqWFKqM
}

// export default AppendMode;