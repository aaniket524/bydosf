import React from "react";
import './style.css'
import Team from "../../components/Team";
import Clients from "../../components/Clients";
import HomeProject from "../../components/HomeProject";
import Process from "../../components/Process";
import CounterSection from "../../components/CounterSection";
import AboutGrid from "../../components/AboutGrid";
import HomeProjects from "../../components/HomeProject/homeproject";

function AboutPage(params) {
    return(
        <>
        <AboutGrid/>
        <CounterSection/>
       
        <Process/>
    
        <Team/>
      
       
       
        <div className="about-clients">
       <Clients/>
       </div>
      <HomeProjects/>
      
        </>
    )
}

export default AboutPage