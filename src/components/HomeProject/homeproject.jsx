import React, { useEffect, useState } from 'react';
import './style.css'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from 'react-icons/fa';
import axios from 'axios';
import { motion } from 'motion/react';


function HomeProjects(){
    const [project, setProject] = useState([])
    var settings = {
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        initialSlide: 0,
        autoplay: true,
        speed: 4000,
        autoplaySpeed: 4000,
    
        cssEase: "linear",
        
        responsive: [
          {
            breakpoint: 1100,
            settings: {
              slidesToShow: 3,
              slidesToScroll: 3,
              infinite: true,
              dots: true
            }
          },
          {
            breakpoint: 800,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 2,
              initialSlide: 2
            }
          },
          {
            breakpoint: 500,
            settings: {
              slidesToShow: 1,
              initialSlide: 0,
              autoplay: true,
              speed: 5000,
              autoplaySpeed: 5000,
              slidesToScroll: 1,
              arrows:true,
            }
          }
        ]
      };

      const fetchData = async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/projects/')
        setProject(response.data)
      }

      useEffect(()=>{
        fetchData()
      },[])
    return(
        <><motion.div 
        initial={{opacity:0, }}
        whileInView={{opacity:1}}
        exit={{opacity:0  }}

       
        transition={{  type:"spring",
          damping:'13',
          stiffness:"100"}}
        className="slider-container"
        >
        <Slider {...settings}>
        
       
       {project.map((data)=>(
         <div class="hover-card">
         <img src={`${data.thumbnail}`}
         class="card-image img-fluid" />
         <div class="overlay">
         <div className='hover-content'>
             <div className="inner-part1">
                 <p className="inner-categ">
                     {data.category}
                 </p>
                 <h4 className="inner-project-name">
                     {data.title}
                 </h4>
             </div>
             <div className="inner-part2">
                 <FaArrowRight className="inner-p-icon"/>
             </div>
         </div>
            
         </div>
         </div>
       ))}
          
                        
                         {/* <div class="hover-card">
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
                         </div> */}


                       
        
        </Slider>
      </motion.div>
        </>
    )
}

export default HomeProjects