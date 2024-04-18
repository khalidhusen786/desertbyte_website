import BasicExample from "../Navbar/BasicExample";
import Service from "../Services/Service";
import About from "../About/About";
import Footer from "../Footer/Footer"
import Header from "../Header/Header";
import Contact from "../Contact/Contact";


const Home=()=>{
    return(
        <div>
        {/* <Background playstatus={playStatus} heroCount={heroCount}/> */}
        <Header/>
        <BasicExample/>
      <Service/>
      <About/>
      <Contact/>
      <Footer/>

        </div>
    )
}

export default Home