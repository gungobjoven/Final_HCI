import "./Projects.css";

function Projects() {
  const projectList = [
    {
      title: "Barangay Feedback System",
      description: "A feedback and administrative system using HTML + Javascript + SQL + Bootstrap.",
    },
    {
      title: "Bus Fare",
      description: "Flutter mobile app so you can know how much the bus fare will be to the location you are going to from current location in lianga only.",
    },
    {
      title: "Angles Burger Menu",
      description: "Web System with Mysql Database, Provider, and real-time ordering burger and manage Stocks.",
    },
        {
      title: "Object Detection with YOLOv8",
      description: "Android Studio application with real-time detection to Fish.",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="project-grid">
        {projectList.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
