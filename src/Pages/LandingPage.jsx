import React from 'react'
import { Projects } from '../components/Projects'
import { Skills } from '../components/Skills'
import dots from '../images/dots.png'
import profileimg2 from '../images/profileimg2.png'

export const LandingPage = () => {
  return (
    <>
    <div class="home-section">
    <section id="about"  class="d-flex align-items-center justify-content-around">
        <div class="d-flex flex-column flex-md-row align-items-center justify-content-around p-4"
        //  style="max-width: 950px;"
         >
        <div class="col-md-6">
            <div className="card shadow-s" 
            // style="max-width: 600px; border: 1px solid #c1c1c1; border-radius: 5px; margin: 2rem;"
            >
                <div className="card-header d-flex justify-content-between" 
                // style="width: 100%; background-color: #efefef; padding: 0.5rem;"
                >
                    <img src={dots} alt="three dots in different colors" />
                    <h1 
                    // style="text-align: center;"
                    >About me</h1>
                </div>
                <div className="card-body" 
                // style="padding: 1rem;"
                >
                    <h1>Hi! 🤗</h1>
                    <p>
                        I'm an ambitious developer with a can-do attitude.
                        I love solving problems and having the opportunity to be creative in my work.
                        Seeing how different ideas take shape makes me happy. 💻
                    </p>
                </div>
            </div>
        </div>
            <div class="col-md-4">
            <img src={profileimg2} class="shadow-sm" alt="En bild på Bella när hon sitter framför sin dator" />
        </div>
    </div>
    </section>

   <div class="d-flex justify-content-around"> 
       <img src="images/icons8-scroll-down-gesture.gif" alt="ikon som visar att man ska scrolla nedåt" /> 
   </div> 

    <section class="cv-section">       
            < Projects />    
            < Skills />
    </section>
    </div>
    </>
  )
}
