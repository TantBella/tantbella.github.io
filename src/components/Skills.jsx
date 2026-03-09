import React, { useEffect, useState } from 'react'
import skillData from '../data/skills.json'

export const Skills = () => {
const [skills, setSkills] = useState(null);
const [errorMessageSkills, setErrorMessageSkills] = useState("")

useEffect(()=>{
    setTimeout(()=> {
        setSkills(skillData);
    }, 600)
    console.log(skills)
})

 if (errorMessageSkills) {
    return <p>{errorMessageSkills}</p>;
  }

  if (!skills) {
    return <p style={{ textAlign: "center" }}>Laddar techstack...</p>;
  }

  return ( 
  <section className="show-skills">
      <h1 className="mt-4">My Techstack</h1>
      <div className="d-flex align-items-center justify-content-around">
        <div className="d-flex flex-wrap justify-content-center align-items-center" 
        // style={{ maxWidth: "950px" }}
        >
          {skills.map((skill, id) => (
            <div className="skill-box" key={id}>
              <h2>{skill.Technology}</h2>
              <p className="small">{skill.Category}</p>
              <p className="small">{skill.Level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
