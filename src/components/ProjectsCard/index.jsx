import React, { useEffect, useState } from "react";
import './style.css';
import { Link } from "react-router-dom";
import axios from "axios";

function ProjectsCard() {
    const [project, setProject] = useState([])
    const fetchData=async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/projects/')
        setProject(response.data)
    }
    useEffect(()=>{
        fetchData()
    },[])
    return (
        <div className="projectscard-main">
            <div className="projects-card">
                {project.map((data)=>(
                    <div className="projectscard">
                    <div className="projectcard-image">
                        <Link to={`/projects/${data.category.toLowerCase()}/${data.slug}`}>
                        <img src={`${data.thumbnail}`} className="img-fluid projectcard-img"/>
                        </Link>
                    </div>
                    
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">{data.category}</p>
                        <Link to={`/projects/${data.category}/${data.slug}`}>
                        <h4 className="projectcard-title">{data.title}</h4>
                        </Link>
                        <h5 className="projectcard-year">{data.starting_date}</h5>
                    </div>
                </div>
                ))}
                
                {/* <div className="projectscard">
                    <div className="projectcard-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/project-img-1.jpg" className="img-fluid projectcard-img" />
                    </div>
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">Design / Marketing</p>
                        <h4 className="projectcard-title">Holding Book Cover</h4>
                        <h5 className="projectcard-year">2025</h5>
                    </div>
                </div>
                <div className="projectscard">
                    <div className="projectcard-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/project-img-3.jpg" className="img-fluid projectcard-img" />
                    </div>
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">Design / Marketing</p>
                        <h4 className="projectcard-title">Holding Book Cover</h4>
                        <h5 className="projectcard-year">2025</h5>
                    </div>
                </div>
                <div className="projectscard">
                    <div className="projectcard-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/project-img-5.jpg" className="img-fluid projectcard-img" />
                    </div>
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">Design / Marketing</p>
                        <h4 className="projectcard-title">Holding Book Cover</h4>
                        <h5 className="projectcard-year">2025</h5>
                    </div>
                </div>
                <div className="projectscard">
                    <div className="projectcard-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/project-img-2.jpg" className="img-fluid projectcard-img" />
                    </div>
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">Design / Marketing</p>
                        <h4 className="projectcard-title">Holding Book Cover</h4>
                        <h5 className="projectcard-year">2025</h5>
                    </div>
                </div>
                <div className="projectscard">
                    <div className="projectcard-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/project-img-4.jpg" className="img-fluid projectcard-img" />
                    </div>
                    <div className='projectcard-content'>
                        <p className="projectcard-categ">Design / Marketing</p>
                        <h4 className="projectcard-title">Holding Book Cover</h4>
                        <h5 className="projectcard-year">2025</h5>
                    </div>
                </div> */}

             

            </div>
        </div>
    );
}

export default ProjectsCard;
