import './Home.css'
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Home(){

    return(
        <>

            <div>
                <h1 className='home-title'>F u l l - s t a c k</h1>
                <h1 className='home-title2'>D e v e l o p e r</h1>

                
            <h2 className='home-title3'>
                Apaixonado por <span className='destaque'>tecnologia</span> e criação de <br></br>
                <span className='destaque'>soluções digitais.</span> Focado em desenvolver <span className='destaque'>aplicações<br></br>
                modernas</span>, <span className='destaque'>responsivas</span> e de <span className='destaque'>qualidade</span>.
            </h2>

            </div>

            <div>
                <ul className='social'>
                    <li className=''><a href=""><FaLinkedin/>Linkdin</a></li>

                    <li className=''><a href=""><FaInstagram/>Instagram</a></li>

                    <li className=''><a href=""><FaGithub/>Github</a></li>
                </ul>
            </div>

           

        </>
    );
}
export default Home;