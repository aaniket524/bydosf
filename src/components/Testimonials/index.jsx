import React, { useEffect, useState } from "react";
import './style.css'
import { FaStar } from "react-icons/fa";
import SimpleSlider from "./carusel";
import axios from "axios";
import { motion } from 'framer-motion';
function Testimonials(params) {
    const [testi, setTesti] = useState([])
    const fetchData = async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/testimonails/')
        setTesti(response.data)
        console.log(response.data)
    }
    useEffect(()=>{
        fetchData()
    },[])
    return(
        <>
    <div className='main-tesitmonials'>
    <div className='testimonials-main'>
            <div className="testimonials">
                <motion.div 
                initial={{opacity:0, x:-50}}
                whileInView={{opacity:1, x:0}}
                transition={{
                    type:"spring",
                    damping:'13',
                    stiffness:"100"
                }}
                exit={{opacity:0, x:-50}}
                className="testimonials-container1">
                    <p className="testimonials-subtitle">
                    Clients feedback
                    </p>
                    <h3 className="testimonials-title">
                    Happy clients feedback about service
                    </h3>
                    <p className="testimonials-para">
                    Site laoreet accumsan vita elementum ornare diam element consectetue vehicula
                    </p>
                   <div className="testimonials-btn"> 
                    <button className="feedback-btn">
                        Submit Your Feedback!
                    </button></div>
                </motion.div>
                <motion.div 
                initial={{opacity:0, x:50}}
                whileInView={{opacity:1, x:0}}
                transition={{
                    type:"spring",
                    damping:'13',
                    stiffness:"100"
                }}
                exit={{opacity:0, x:50}}
                className="testimonials-container2">
                    {testi && testi.map((data, index)=>(
  <div className="testimonials-card" key={index}>
  <div className="testimonails-card-data">
      <img src={`https://aniket.pythonanywhere.com${data.image}`}
      className='testimonal-img img-fluid'/>
      <p className="testimonial-txt">
      {data.desc}
      </p>
      <span className="rating">
         <div className="rating1">
         <FaStar className="rating-icon"/>
         </div>
         <div className="rating1">
         <FaStar className="rating-icon"/>
         </div>
         <div className="rating1">
         <FaStar className="rating-icon"/>
         </div>
         <div className="rating1">
         <FaStar className="rating-icon"/>
         </div><div className="rating1">
         <FaStar className="rating-icon"/>
         </div>
      </span>
      <div className="testimonials-author">
          <centre>
            <h5 className="testimonial-title">
          {data.name}
          </h5>
          </centre>
        <centre>
              <p className="testimonails-prof">
          {data.prof}
          </p>
          </centre>
      </div>
  </div>
  
</div>
                    ))}
                  
                    {/* <div className="testimonials-card">
                        <div className="testimonails-card-data">
                            <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-test-2.png" 
                            className='testimonal-img img-fluid'/>
                            <p className="testimonial-txt">
                            scelerisque netus auctor suscipit vehicula one pellentesque elementum vehicula
                             adipiscing natoque tortor fermentum fermentum to pellentesque per interdum este mauris.
                            </p>
                            <span className="rating">
                               <div className="rating1">
                               <FaStar className="rating-icon"/>
                               </div>
                               <div className="rating1">
                               <FaStar className="rating-icon"/>
                               </div>
                               <div className="rating1">
                               <FaStar className="rating-icon"/>
                               </div>
                               <div className="rating1">
                               <FaStar className="rating-icon"/>
                               </div><div className="rating1">
                               <FaStar className="rating-icon"/>
                               </div>
                            </span>
                            <div className="testimonials-author">
                                <h5 className="testimonial-title">
                                Maria 
                                </h5>
                                <p className="testimonails-prof">
                                Sr. Executive
                                </p>
                            </div>
                        </div>
                        
                    </div> */}
                </motion.div>
            </div>
        </div>
    </div>
        </>
    )
}

export default Testimonials