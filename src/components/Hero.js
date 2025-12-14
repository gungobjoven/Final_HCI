import "./Hero.css";
import profilePic from "./me.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">
  <div className="hero-image">
    <img src={profilePic} alt="Joven R. Gungob Jr." className="profile-pic" />
  </div>

  <div className="hero-text">
    <h1>Hello Good Day, I'm <span>Joven R. Gungob Jr.</span></h1>
    <p>
      A passionate developer specializing in Web developers and mobile app
      full-stack systems.
    </p>
    <a href="#projects" className="btn">View My Projects</a>
  </div>
</section>
  );
}

export default Hero;
