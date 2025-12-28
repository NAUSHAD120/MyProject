import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import Naushad_img from '../../assets/Naushad_img.png'

const About = () => {
  return (
    <div id="about" className="about">
      <div className="about-title">
        <h1>About Me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={Naushad_img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              I am a passionate Frontend Developer currently in my third year of
              studies, building a strong foundation in modern web technologies
              and design principles. Throughout my academic journey, I have had
              the opportunity to work on various projects that showcase my
              creativity, problem-solving skills, and attention to detail.
            </p>
            <p>
              My enthusiasm for frontend development drives me to continuously
              learn, improve, and bring innovation and dedication to every
              project I undertake.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill">
              <p>HTML</p>
              <hr style={{ width: "70%" }} />
              <p>REACT.JS</p>
              <hr style={{ width: "50%" }} />
              <p>CSS</p>
              <hr style={{ width: "70%" }} />
              <p>JAVASCRIPT</p>
              <hr style={{ width: "50%" }} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>1+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>2+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>1</h1>
          <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
