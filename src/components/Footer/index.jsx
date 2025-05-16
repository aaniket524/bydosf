import React, { useEffect, useState } from 'react';
import './style.css'
import { FaArrowRight, FaMailBulk, FaPhone, FaPhoneAlt } from 'react-icons/fa';
import { FaLocationCrosshairs, FaLocationPin, FaMessage, FaRegMessage, FaSignalMessenger } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Footer(params) {
    const navigate = useNavigate()
    const [services, setServices] = useState([])
    const fetchData= async()=>{
        try {
            const response = await axios.get('http://192.168.1.4:8000/api/blogs/');
            setServices(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }
    useEffect(()=>{
        fetchData()
    },[])
    const handleClick=()=>{
        navigate('/contact-us')
    }
    return(
        <>
        <div className='main-footer'>
        <div className='footer-main'>
            <div className='footer'>
                <div className='footer-container1'>
                    <h3 className='footer-help-txt'>
                    Need Any IT services?<br/> send message
                    </h3>
                    <button className='contacts' onClick={handleClick}>
                        Contact Us <FaArrowRight className='contacts-icon'/>
                    </button>
                </div>
                <div className='footer-container2'>
                    <h5 className='footer-title'>
                    Our Service
                    </h5>
                    <div className='footer-items'>
                        <ul className='footer-item-ul'>
                            <Link to='/services/content'>
                            
                            <li className='footermenu'>Content</li>
                            </Link>
                            <Link to='/services/design'>
                            <li className='footermenu'>Design</li>
                            </Link>
                            <Link to='/services/branding'>
                            <li className='footermenu'>Branding</li>
                            </Link>
                            <Link to='/services/marketing'>
                            <li className='footermenu'>Marketing</li>
                            </Link>
                            <Link to='/services/strategy'>
                            <li className='footermenu'>Strategy</li>
                            </Link>
                            <Link to='/services/development'>
                            <li className='footermenu'>Development</li>
                            </Link>
                        </ul>
                    </div>
                </div>
                <div className='footer-container3'>
                <h5 className='footer-title'>
                    Contact
                </h5>
                <div className='footer-loc'>
                   <div className='footer-inner'>
                   <div className='footer-icons'>
                        <FaLocationCrosshairs className='footer-icon'/>
                    </div>
                    <div className='footer-details'>
                        <h5 className='footer-details-title'>Location:</h5>
                        <p className="footer-details-subtitle">250 Modoc Alley Pocilo ID 83204, United States
                        </p>
                    </div>
                   </div>
                   <div className='footer-inner'>
                   <div className='footer-icons'>
                        <FaPhoneAlt className='footer-icon'/>
                    </div>
                    <div className='footer-details'>
                        <h5 className='footer-details-title'>Phone No:</h5>
                        <p className="footer-details-subtitle">(+012) 3456 7890
                        </p>
                    </div>
                   </div>
                   <div className='footer-inner'>
                   <div className='footer-icons'>
                        <FaRegMessage className='footer-icon'/>
                    </div>
                    <div className='footer-details'>
                        <h5 className='footer-details-title'>Email Us:</h5>
                        <p className="footer-details-subtitle">support@bydos.com
                        </p>
                    </div>
                   </div>
                </div>
                </div>
                <div className='footer-container4'>
                <h5 className='footer-title'>
                    Our Gallery
                </h5>
                <div className='gallery-section'>
                    {services.map((data)=>(
                        <div className='gallery-inner' key={data.id}>
                       <Link to={`/blogs/${data.category.toLowerCase()}/${data.slug}`}>
                       <img src={`http://192.168.1.4:8000/${data.image}`}
                          alt={data.title}
                        className='gallry img-fluid'/></Link>
                    </div>
                    ))}
                    
                    {/* <div className='gallery-inner'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-4.jpg'
                        className='gallry img-fluid'/>
                    </div>
                    <div className='gallery-inner'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-5.jpg'
                        className='gallry img-fluid'/>
                    </div>
                    <div className='gallery-inner'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-6.jpg'
                        className='gallry img-fluid'/>
                    </div>
                    <div className='gallery-inner'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-3.jpg'
                        className='gallry img-fluid'/>
                    </div>
                    <div className='gallery-inner'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-1.jpg'
                        className='gallry img-fluid'/>
                    </div> */}
                </div>
                </div>
            </div>
        </div>
        </div>
        </>
    )
}
export default Footer