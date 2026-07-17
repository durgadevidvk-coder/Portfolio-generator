import { useState } from "react";
import PortfolioPreview from "./PortfolioPreview";
import "./App.css";


function App() {
  
const [portfolioData, setPortfolioData] = useState({
  personalInfo: {
    name: "",
    title: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
  },
  skills: [],
  projects: [],
});

  const [skillInput, setSkillInput] = useState("");

  

  const [projectInput, setProjectInput] = useState({
  title: "",
  description: "",
  url: "",
});

const [selectedTheme, setSelectedTheme] = useState("Modern");

const addSkill = () => {
  if (skillInput.trim() === "") return;

  setPortfolioData({
    ...portfolioData,
    skills: [...portfolioData.skills, skillInput],
  });

  setSkillInput("");
};


const removeSkill = (index) => {
  const updatedSkills = portfolioData.skills.filter(
    (_, i) => i !== index
  );

  setPortfolioData({
    ...portfolioData,
    skills: updatedSkills,
  });
};

const addProject = () => {
  if (
    projectInput.title.trim() === "" ||
    projectInput.description.trim() === "" ||
    projectInput.url.trim() === ""
  ) {
    return;
  }

  setPortfolioData({
    ...portfolioData,
    projects: [...portfolioData.projects, projectInput],
  });

  setProjectInput({
    title: "",
    description: "",
    url: "",
  });
};

const removeProject = (index) => {
  const updatedProjects = portfolioData.projects.filter(
    (_, i) => i !== index
  );

  setPortfolioData({
    ...portfolioData,
    projects: updatedProjects,
  });
};


const [isEditing, setIsEditing] = useState(true);


  return (

    
    <div className="container">
      <button
  className="preview-btn"
  onClick={() => setIsEditing(!isEditing)}
>
  {isEditing ? "Preview Portfolio" : "Edit Portfolio"}
</button>

<br /><br />
      
{isEditing ? (
  <>
    <h1>Portfolio Generator</h1>
      <h2>Personal Information</h2>

      <input
        type="text"
        placeholder="Name"
        value={portfolioData.personalInfo.name}
        onChange={(e) =>
          setPortfolioData({
            ...portfolioData,
            personalInfo: {
              ...portfolioData.personalInfo,
              name: e.target.value,
            },
          })
        }
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Title"
        value={portfolioData.personalInfo.title}
        onChange={(e) =>
          setPortfolioData({
            ...portfolioData,
            personalInfo: {
              ...portfolioData.personalInfo,
              title: e.target.value,
            },
          })
        }
      />

      <br />
      <br />

      <textarea
        placeholder="Bio"
        value={portfolioData.personalInfo.bio}
        onChange={(e) =>
          setPortfolioData({
            ...portfolioData,
            personalInfo: {
              ...portfolioData.personalInfo,
              bio: e.target.value,
            },
          })
        }
      />


<input
  type="email"
  placeholder="Email"
  value={portfolioData.personalInfo.email}
  onChange={(e) =>
    setPortfolioData({
      ...portfolioData,
      personalInfo: {
        ...portfolioData.personalInfo,
        email: e.target.value,
      },
    })
  }
/>

<input
  type="text"
  placeholder="Phone"
  value={portfolioData.personalInfo.phone}
  onChange={(e) =>
    setPortfolioData({
      ...portfolioData,
      personalInfo: {
        ...portfolioData.personalInfo,
        phone: e.target.value,
      },
    })
  }
/>

<input
  type="text"
  placeholder="Location"
  value={portfolioData.personalInfo.location}
  onChange={(e) =>
    setPortfolioData({
      ...portfolioData,
      personalInfo: {
        ...portfolioData.personalInfo,
        location: e.target.value,
      },
    })
  }
/>
      <h2>Skills</h2>

      <input
        type="text"
        placeholder="Enter a skill"
        value={skillInput}
        onChange={(e) => setSkillInput(e.target.value)}
      />

     <button className="add-btn" onClick={addSkill}>
  Add Skill
</button>

      <ul>
        {portfolioData.skills.map((skill, index) => (
          <li key={index}>
            {skill}

          <button
  className="remove-btn"
  onClick={() => removeSkill(index)}
>
  Remove
</button>
          </li>
        ))}
      </ul>

<h2>Projects</h2>

<input
  type="text"
  placeholder="Project Title"
  value={projectInput.title}
  onChange={(e) =>
    setProjectInput({
      ...projectInput,
      title: e.target.value,
    })
  }
/>

<br /><br />

<textarea
  placeholder="Project Description"
  value={projectInput.description}
  onChange={(e) =>
    setProjectInput({
      ...projectInput,
      description: e.target.value,
    })
  }
/>

<br /><br />

<input
  type="text"
  placeholder="Project URL"
  value={projectInput.url}
  onChange={(e) =>
    setProjectInput({
      ...projectInput,
      url: e.target.value,
    })
  }
/>

<br /><br />

<button className="add-btn" onClick={addProject}>
  Add Project
</button>


{portfolioData.projects.map((project, index) => (
  <div key={index} className="project-card">
    <h3>{project.title}</h3>

    <p>{project.description}</p>

    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
    >
      {project.url}
    </a>





    <br /><br />
<button
  className="remove-btn"
  onClick={() => removeProject(index)}
>
  Remove
</button>
   
  </div>
))}

<h2>Select Theme</h2>

<select
  value={selectedTheme}
  onChange={(e) => setSelectedTheme(e.target.value)}
>
  <option value="Modern">Modern</option>
  <option value="Minimalist">Minimalist</option>
  <option value="Creative">Creative</option>
</select>
<p>
  Selected Theme: <strong>{selectedTheme}</strong>
</p>

    </>
  ) : (
    <PortfolioPreview
      portfolioData={portfolioData}
      selectedTheme={selectedTheme}
    />
  )}
    </div>




  );
}

export default App;