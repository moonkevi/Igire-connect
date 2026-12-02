import igire1 from '../../assets/igire1.jfif';
import igire2 from '../../assets/igire2.jfif';

import { ArrowRight, MoveUpRight } from 'lucide-react';
import '../../styles/Hero.css';

function Hero() {
   return (
      <section className="hero">
         <div className="hero-content">
            <span className="hero-label">WELCOME TO IGIRE CONNECT</span>

            <h1>
               Your campus.
               <br />
               <span>One connected experience.</span>
            </h1>

            <p>
               Access campus services, stay informed and connect with your
               institution through one simple platform.
            </p>

            <div className="hero-buttons">
               <button className="primary-btn">
                  Get Started <ArrowRight size={18} />
               </button>

               <a href="#services" className="secondary-btn">
                  Explore Services <MoveUpRight size={17} />
               </a>
            </div>
         </div>

         <div className="hero-visual">
            <div className="hero-image-main">
               <img src={igire1} alt="Students at Igire Rwanda" />
            </div>

            <div className="hero-image-small">
               <img src={igire2} alt="Igire Rwanda campus" />
            </div>
         </div>
      </section>
   );
}

export default Hero;
