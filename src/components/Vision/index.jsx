import React from "react";
import './style.css'
import { FaArrowRight, FaSuperpowers } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { motion } from 'framer-motion';


function Vision(params) {
    const navigate = useNavigate()
    const handleClick=()=>{
        navigate('/about')
    }
    return(
        <>
       <div className="main-vision">
       <div className="vision-main">
            <div className="vision">
                <motion.div 
                   whileInView={{ opacity: 1, x:0 }}
                   initial={{ opacity: 0, x:-30 }}
                   transition={{ duration: 1, ease: "easeInOut" }}
                   exit={{ opacity: 0, x:-30 }}
                className="vision-container1">
                    <div className="certified">
                        <h4 className="certifieds">Certified Company</h4>
                    </div>
                    <div className="certi-icons">
                        <FaArrowRight className="certi-icon" onClick={handleClick}/>
                    </div>
                </motion.div>
                <motion.div 
                 whileInView={{ opacity: 1, x:0 }}
                 initial={{ opacity: 0, x:30 }}
                 transition={{ duration: 1, ease: "easeInOut" }}
                 exit={{ opacity: 0, x:30 }}
                className="vision-container2">
                <div className="mission">
                        <h4 className="missions">our vision & mission
                        </h4>
                    </div>
                    <div className="mission-icons">
                        <FaArrowRight className="mission-icon" onClick={handleClick}/>
                    </div>
                </motion.div>
            </div>
        </div>
       </div>
        </>
    )
}
export default Vision