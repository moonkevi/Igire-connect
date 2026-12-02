import '../../styles/Navbar.css';
import igireLogo from '../../assets/logo-igire.avif';

function Navbar() {
   return (
      <nav className="navbar">
         <div className="navbar-logo">
            <img src={igireLogo} alt="IGiRE Rwanda Logo" />
         </div>

         <div className="navbar-links">
            <a href="/">Home</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="/login">How it works</a>
         </div>

         <div className="navbar-access">
            <a href="/access">Acces portal</a>
         </div>
      </nav>
   );
}

export default Navbar;
