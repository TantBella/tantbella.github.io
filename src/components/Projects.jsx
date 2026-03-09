import React, { useEffect, useState } from 'react'
import projectData from '../data/projects.json'

export const Projects = () => {
    const [projects, setProjects] = useState(null);
    const [errorMessageProjects, setErrorMessageProjects] = useState("")

    useEffect(()=>{
    setTimeout(()=> {
        setProjects(projectData);
    }, 600)
}, [])

 if (errorMessageProjects) {
    return <p>{errorMessageProjects}</p>;
  }

  if (!projects) {
    return <p style={{ textAlign: "center" }}>Laddar techstack...</p>;
  }
  return (
      <section className="show-projects">
      <h1>My Projects</h1>

      {errorMessageProjects ? (
        <p>{errorMessageProjects}</p>
      ) : !projects ? (
        <p>Laddar Projekt...</p>
      ) : (
        <div className="d-flex align-items-center justify-content-around">
          <ul className="d-flex flex-column flex-md-row" 
        //   style={{ padding: 0, listStyle: "none" }}
          >
            {projects.map(project => (
              <li key={project.id} className="p-2" 
            //   style={{ listStyle: "none" }}
              >
                <div className="card shadow-s" 
                // style={{ width: "350px", border: "1px solid #c1c1c1", borderRadius: "8px" }}
                >
                  <div className="card-header d-flex justify-content-between" 
                //   style={{ width: "100%", backgroundColor: "#efefef", padding: "0.5rem" }}
                  >
                    <img src="/images/dots.png" alt="three dots in different colors" />
                    <span 
                    // style={{ textAlign: "center", textTransform: "uppercase", marginLeft: "1rem" }}
                    >{project.Name}</span>
                  </div>
                  <div className="card-body p-4" 
                //   style={{ padding: "1rem", backgroundColor: "#fff", height: "120px" }}
                  >
                    <p className="project-description">{project.Description}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
