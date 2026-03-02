import React from "react";
import './style.css'
import Clients from "../Clients";
import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";


function SuccessRating(params) {
    return(
        <>
       <div className="main-successrating">
       <div className="successrating-main">
            <div className='successrating'>
                <div className="successrating-container1">
                    <motion.img 
                      initial={{ opacity: 0, y: 50 }}
                      exit={{ opacity: 0, y: 50 }}
                
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100,
                        damping: 15,
                      }}
                    src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-progress-1.jpg"
                    className="succesrating-img img-fluid"/>
                </div>
                <motion.div 
                 initial={{ opacity: 0, x: 50 }}
                 exit={{ opacity: 0, x: 50 }}
           
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{
                   duration: 0.6,
                   type: "spring",
                   stiffness: 100,
                   damping: 15,
                 }}
                className="successrating-container2">
                    <div className="successrating-content">
                        <p className="successrating-subtitle">success rating
                        </p>
                        <h4 className="successrating-title">
                            Transform Your Business with BR Tech World
                        </h4>
                        <p className="successrating-txt">
                       At BR Tech World, we deliver innovative digital solutions that help brands grow, engage, and lead in today’s competitive market. Our expertise blends strategy, creativity, and technology to build impactful digital experiences that drive real results.
                       We build fast, scalable, and secure web and application solutions tailored to your business goals—turning ideas into powerful digital products.
                       </p>

                        <h1 className="progressbar">Development <span className="num" data-val='70'> </span></h1>
                            <div className="progress">
                                <div className="bar"></div>
                            </div><h1 className="progressbar2">Marketing Strategies <span className="num" data-val='90'></span></h1>
                            <div className="progress1">
                                <div className="bar"></div>
                            </div>
                            <h1 className="progressbar3">Design <span className="num" data-val='90'></span></h1>
                            <div className="progress2">
                                <div className="bar"></div>
                            </div>
                            <h1 className="progressbar4">Data Driven Strategies <span className="num" data-val='90'></span></h1>
                            <div className="progress3">
                                <div className="bar"></div>
                            </div>

                            <button className="progressbnt"> Learn More <FaArrowRight className="progress-icon"/></button>
                    </div>
                    
                </motion.div>
            </div>

            <Clients/>
        </div>
       </div>
        </>
    )
}
export default SuccessRating