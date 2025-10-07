import React from "react";
import "./Front.css"
const Front =() =>{
return(
    <div className="body">

       <div className="head">
         <h1 id="text">AI POWERED RESUME</h1>
        <h3 id="tex">Interview assistant</h3>
          
       </div>
        <p id="p1">
          This project is an advanced AI tool designed to empower job seekers by providing intelligent, end-to-end support for their career journey. <br />
          It leverages machine learning to analyze job market trends and applicant behaviors, offering two core functionalities. First, the AI-Powered <br />
          Resume Builder assists users in creating an optimized resume that is more likely to pass through automated Applicant Tracking Systems (ATS) and <br />
          impress human recruiters. It suggests tailored keywords, improves grammar and phrasing, and provides modern formatting options. Second, the AI <br />
          Interview Assistant prepares candidates for interviews by conducting mock sessions. It provides real-time feedback on speaking pace, tone, and <br />
          filler words, and generates personalized questions based on the user's resume and the job description. The ultimate goal of this project is to give <br />
          job seekers a competitive edge, boosting their confidence and significantly increasing their chances of securing a job.








          </p>
            <input type="file" id="resumeInput" accept="application/pdf" hidden />
           <label for="resumeInput" class="custom-btn">Choose Resume</label>

    </div>
)}

export default Front