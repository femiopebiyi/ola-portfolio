import profileImg from "../assets/hero-image.png";
import "../styling/about.css";
import Skills from "./Skills";

export default function About() {
  return (
    <div className="about" id="about">
      <h1>About Me</h1>
      <p className="first-p">
        User interface and user experience and also video editing
      </p>

      <div className="about-main">
        <div className="about-left">
          <div className="circle"></div>
          <img src={profileImg} alt="" className="profile-img" />
        </div>
        <div className="about-right">
          <p>
            A software engineer, the modern-day architect of digital realms,
            navigates the ethereal landscapes of code, sculpting intangible
            structures that shape our technological world. With fingers poised
            over keyboards like virtuoso pianists, they compose symphonies of
            logic, their minds a labyrinth of algorithms and solutions.Their
            canvas is a screen, a vast expanse where lines of code dance in
            intricate patterns, weaving the fabric of programs and applications.
            Each keystroke is a brushstroke, crafting intricate architectures
            and breathing life into innovative designs.In this digital atelier,
            they don the mantle of problem solvers, confronting bugs and
            glitches like valiant knights in an ever-evolving quest for
            perfection. Debugging becomes a noble pursuit, unraveling the
            mysteries hidden within the tangled webs of code. designs.In this
            digital atelier.
          </p>

          <button className="download">Download CV</button>
        </div>
      </div>

      <div className="skills">
        <Skills />
      </div>
    </div>
  );
}
