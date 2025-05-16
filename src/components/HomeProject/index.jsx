import React from "react";
import './style.css'
import { FaArrowRight } from "react-icons/fa";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import HomeProjects from "./homeproject";



function HomeProject(params) {
    return(
        <>
       

       <div className="main-homeproject">
       <div className="homeproject-main">
       {/* <HomeProjects/> */}
      
            <div className="homeproject">
                
           
               {/* <div class="hover-card">
                <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-project-img-2.jpg" 
                class="card-image img-fluid" />
                <div class="overlay">
                <div className='hover-content'>
                    <div className="inner-part1">
                        <p className="inner-categ">
                            Branding Design
                        </p>
                        <h4 className="inner-project-name">
                            Watch Mockup
                        </h4>
                    </div>
                    <div className="inner-part2">
                        <FaArrowRight className="inner-p-icon"/>
                    </div>
                </div>
                   
                </div>
                </div>
                <div class="hover-card">
                <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-project-img-3.jpg" 
                class="card-image img-fluid" />
                <div class="overlay">
                <div className='hover-content'>
                    <div className="inner-part1">
                        <p className="inner-categ">
                            Branding Design
                        </p>
                        <h4 className="inner-project-name">
                            Watch Mockup
                        </h4>
                    </div>
                    <div className="inner-part2">
                        <FaArrowRight className="inner-p-icon"/>
                    </div>
                </div>
                   
                </div>
                </div>
                <div class="hover-card">
                <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-project-img-4.jpg" 
                class="card-image img-fluid" />
                <div class="overlay">
                <div className='hover-content'>
                    <div className="inner-part1">
                        <p className="inner-categ">
                            Branding Design
                        </p>
                        <h4 className="inner-project-name">
                            Watch Mockup
                        </h4>
                    </div>
                    <div className="inner-part2">
                        <FaArrowRight className="inner-p-icon"/>
                    </div>
                </div>
                   
                </div>
                </div>
                <div class="hover-card">
                <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-project-img-1.jpg" 
                class="card-image img-fluid" />
                <div class="overlay">
                <div className='hover-content'>
                    <div className="inner-part1">
                        <p className="inner-categ">
                            Branding Design
                        </p>
                        <h4 className="inner-project-name">
                            Watch Mockup
                        </h4>
                    </div>
                    <div className="inner-part2">
                        <FaArrowRight className="inner-p-icon"/>
                    </div>
                </div>
                   
                </div>
                </div> */}
            </div>
           

        </div>
       </div>
        </>
    )
}

export default HomeProject