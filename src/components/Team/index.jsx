import React, { useEffect, useState } from 'react';
import './style.css';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FiShare2 } from 'react-icons/fi';
import axios from 'axios';
function Team(params) {
    const [team, setTeam] = useState([])
    const fetchData = async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/team/')
            setTeam(response.data)
        
    }
    useEffect(()=>{
        fetchData()
    },[])
    return(
        <>
       <div className='main-team'>
       <div className='team-main'>
            <p className='team-subtitle'>
            executive member
            </p>
            <h3 className='team-title'>
            our dedicated team
            </h3>
            <div className='team'>
                <div className='team-container'>
                    {team && team.map((data)=>(
                        <div className='team-card' key={data.id}>
                        <div className='team-card-image'>
                        <div className="team-img-wrapper">
                        <img src={`https://aniket.pythonanywhere.com${data.image}`}
                        className='team-img img-fluid'/>
                        {/* Share Icon */}
                        <div className='share-wrapper'>
                        <div className='share-icon'>
                        <FiShare2 className='faicon' />
                        </div>

                        {/* Social Icons on Hover */}
                        <div className='social-overlay'>
                        <ul className='social-icons'>
                            <li><FaFacebook className='faicons'/></li>
                            <li><FaInstagram  className='faicons'/></li>
                            <li><FaLinkedin className='faicons' /></li>
                        </ul>
                        </div>
                        </div>
                        </div></div>
                        <div className="card-content">
                        <p className='card-prof'>
                            {data.prof}
                        </p>
                        <h3 className='card-name'>{data.name}
                        </h3>
                        </div>
                        </div>
                    ))}
                     {/* <div className='team-card'>
                       <div className='team-card-image'>
                        <div className="team-img-wrapper">
                       <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-team-3.jpg'
                        className='team-img img-fluid'/>
                         <div className='share-wrapper'>
                        <div className='share-icon'>
                        <FiShare2 className='faicon' />
                        </div>

                        <div className='social-overlay'>
                        <ul className='social-icons'>
                            <li><FaFacebook className='faicons'/></li>
                            <li><FaInstagram  className='faicons'/></li>
                            <li><FaLinkedin className='faicons' /></li>
                        </ul>
                        </div>
                        </div>
                       </div></div>
                       <div className="card-content">
                        <p className='card-prof'>
                            CEO & Founder
                        </p>
                        <h3 className='card-name'>Jackie D. Degan
                        </h3>
                       </div>
                    </div>   */}
                    {/* <div className='team-card'>
                       <div className='team-card-image'>
                        <div className="team-img-wrapper">
                       <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-team-4.jpg'
                        className='team-img img-fluid'/>
                         <div className='share-wrapper'>
                        <div className='share-icon'>
                        <FiShare2 className='faicon' />
                        </div>

                        <div className='social-overlay'>
                        <ul className='social-icons'>
                            <li><FaFacebook className='faicons'/></li>
                            <li><FaInstagram  className='faicons'/></li>
                            <li><FaLinkedin className='faicons' /></li>
                        </ul>
                        </div>
                        </div>
                       </div></div>
                       <div className="card-content">
                        <p className='card-prof'>
                            Admin Officer
                        </p>
                        <h3 className='card-name'>Melissa s. Pope
                        </h3>
                       </div>
                    </div> */}
                </div>
            </div>
        </div>
       </div>
        </>
    )
}
export default Team;
