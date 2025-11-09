import "../styling/home.css";
import insta from "../assets/insta.png";
import linkedin from "../assets/linkedin.png";
import twitter from "../assets/basketball.png";
import behance from "../assets/behance.png";
import profileImg from "../assets/hero-image.png";

export default function Home() {
  return (
    <div className="home" id="home">
      <div className="home-left">
        <p>
          Hi I am <br />
          <strong>OLAWALE-OLAKUNLE OLAOLUWA</strong>
        </p>

        <h1>Bubble Developer</h1>

        <div className="socials">
          <span>
            <img src={insta} alt="" />
          </span>
          <span>
            <img src={linkedin} alt="" />
          </span>
          <span>
            <img src={twitter} alt="" />
          </span>
          <span>
            <img src={behance} alt="" />
          </span>
        </div>

        <div className="buttons">
          <button>Hire me</button>
          <button>Download CV</button>
        </div>

        <div className="misc">
          <div className="experience">
            <h2>5+</h2>
            <p>Experience</p>
          </div>
          <div className="projects">
            <h2>20+</h2>
            <p>Projects Done</p>
          </div>

          <div className="happy-client">
            <h2>80+</h2>
            <p>Happy Clients</p>
          </div>
        </div>
      </div>

      <div className="home-right">
        <div className="circle"></div>
        <img src={profileImg} alt="" className="profile-img" />
      </div>
    </div>
  );
}
