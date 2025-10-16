import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      <header>
        <h1>Hasmitha Peddi</h1>
        <p>Computer Science Student | Tech Enthusiast</p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Hello! I am a passionate computer science student who loves coding,
          designing responsive websites, and building creative projects.
        </p>
      </section>

      <section className="projects">
        <h2>My Projects</h2>
        <div className="project-container">
          <div className="project">
            <h3>TravelMate</h3>
            <p>A responsive website that shows various tourist places across India who wants to get an idea about the tourist place.</p>
          </div>
          <div className="project">
            <h3>Weather App</h3>
            <p>A web app that displays real-time weather data using an API.</p>
          </div>
          <div className="project">
            <h3>Tribecraft</h3>
            <p>TribeCraft is a creative platform that empowers local artisans and tribal communities by showcasing their handcrafted art, pottery, and cultural crafts online.</p>
          </div>
          <div className="project">
            <h3>Portfolio</h3>
            <p>This portfolio showcases my web development work,real time projects and skills.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2025 Hasmitha Peddi | Designed using React & CSS</p>
      </footer>
    </div>
  );
}

export default App;
