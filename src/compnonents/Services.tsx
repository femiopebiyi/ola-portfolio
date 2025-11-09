import "../styling/services.css";
import people from "../assets/Combined-Shape.png";

export default function Services() {
  return (
    <div className="services" id="services">
      <h1>Services Page</h1>
      <p className="service-p">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Incidunt,
        assumenda.
      </p>

      <div className="service-box">
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
        <div className="service">
          <img src={people} alt="" />
          <h3>App Design</h3>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Earum?
          </p>
        </div>
      </div>
    </div>
  );
}
