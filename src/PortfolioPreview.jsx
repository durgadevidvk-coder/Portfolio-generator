function PortfolioPreview({ portfolioData, selectedTheme }) {
  const themeClasses = {
    Modern: "modern",
    Minimalist: "minimalist",
    Creative: "creative",
  };

  return (
    <div className={themeClasses[selectedTheme]}>
      <section className="hero">
        <h1>{portfolioData.personalInfo.name}</h1>
        <h2>{portfolioData.personalInfo.title}</h2>
        <p>{portfolioData.personalInfo.bio}</p>
      </section>

      <hr />

      <section>
        <h2>Skills</h2>

        <div className="skills-grid">
          {portfolioData.skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <hr />

     <section>
  <h2>Projects</h2>

  <div
    className={
      selectedTheme === "Modern"
        ? "projects-grid"
        : "projects-list"
    }
  >
    {portfolioData.projects.map((project, index) => (
      <div className="project-card" key={index}>
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
        >
          View Project
        </a>
      </div>
    ))}
  </div>
</section>

<footer className="footer">
  <h2>Contact</h2>

  <p>Email: {portfolioData.personalInfo.email}</p>

  <p>Phone: {portfolioData.personalInfo.phone}</p>

  <p>Location: {portfolioData.personalInfo.location}</p>
</footer>

    </div>
  );
}

export default PortfolioPreview;