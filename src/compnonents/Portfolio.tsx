import { useState } from "react";
import "../styling/portfolio.css";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  categories: string[];
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Website Design",
    "App Mobile Design",
    "App Desktop",
    "Branding",
  ];

  const projectImages = [project1, project2, project3];

  const projects: Project[] = [
    {
      id: 1,
      title: "Name Project",
      category: "Categories",
      image: projectImages[0],
      categories: ["Website Design", "Branding"],
    },
    {
      id: 2,
      title: "Name Project",
      category: "Categories",
      image: projectImages[1],
      categories: ["App Mobile Design"],
    },
    {
      id: 3,
      title: "Name Project",
      category: "Categories",
      image: projectImages[2],
      categories: ["Website Design"],
    },
    {
      id: 4,
      title: "Name Project",
      category: "Categories",
      image: projectImages[0],
      categories: ["App Desktop"],
    },
    {
      id: 5,
      title: "Name Project",
      category: "Categories",
      image: projectImages[1],
      categories: ["Branding", "Website Design"],
    },
    {
      id: 6,
      title: "Name Project",
      category: "Categories",
      image: projectImages[2],
      categories: ["App Mobile Design", "App Desktop"],
    },
    {
      id: 7,
      title: "Name Project",
      category: "Categories",
      image: projectImages[0],
      categories: ["Website Design"],
    },
    {
      id: 8,
      title: "Name Project",
      category: "Categories",
      image: projectImages[1],
      categories: ["Branding"],
    },
    {
      id: 9,
      title: "Name Project",
      category: "Categories",
      image: projectImages[2],
      categories: ["App Desktop", "Website Design"],
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <div className="portfolio" id="portfolio">
      <h1>Portfolio</h1>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-overlay">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
