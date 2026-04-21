import Header from '../Header'
import './index.css'

import { useNavigate } from 'react-router'
const Home=()=>{
    const navigate=useNavigate();
   const  onClickNavigate=()=>{
    navigate("/books")

    }

    return (

       <div className="home-bg"> 
       <Header/>
    
       <div className="banner">
        <div className="banner-text">
            <h1>Expand Your Mind. <br/>Read A Book </h1>
            <p> A book description is one of the most important marketing tools a writer has. An effective one can increase visibility, boost click-through rates, and, ultimately, drive sales. A weak one? It may cost you readers, before they even get to the first page. A well-designed life is a life that is generative—it is constantly creative, productive, changing, holy, and there is always the possibility of surprise.</p>
            <button onClick={onClickNavigate}>Expore Now</button>
        </div>
       </div>
       </div>
    )
}
export default Home