import React from 'react'

export const Skills = () => {
     if (!string.IsNullOrEmpty(errorMessageSkills))
    {
        <p>errorMessageSkills</p>
    }
    else if (skills == null)
    {
        <p 
        // style="text-align: center;"
        >Laddar techstack...</p>
    }
    else
    {
                <div class="d-flex align-items-center justify-content-around">
            <div class="d-flex flex-wrap justify-content-center align-items-center" style="max-width: 950px;">
            @foreach (var skill in skills)
            {
                <div class="skill-box">
                    <h2>skill.Technology</h2>
                    <p class="small">
                        skill.Category
                    </p>
                    <p class="small">@skill.Level
                        </p>
                    <p class="small">
                        skill.YearsOfExperience år</p>
                </div>
            }
        </div>
        </div>
    }
  return (
<section class="show-skills">
    <h1 class="mt-4">My Techstack</h1>
   
</section>
  )
}
