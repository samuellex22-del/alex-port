function Projects() {

  const projects = [
    {
      title: "Project One",
      description: "My first React project.",
      link: "#"
    },
    {
      title: "Project Two",
      description: "A website I built using React.",
      link: "#"
    },
    {
      title: "Project Three",
      description: "Another project I worked on."
    }
  ];

  return (
    <section style={{marginBottom:"50px"}}>
      <h2>Projects</h2>

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
        gap:"20px"
      }}>
        {projects.map((project, index) => (
          <div key={index} style={{
            border:"1px solid #ddd",
            padding:"20px",
            borderRadius:"8px"
          }}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <button style={{marginTop:"10px"}}>
              View Project
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;