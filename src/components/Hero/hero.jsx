import React from "react";
import './style.css'
import { motion } from "motion/react"
import { FaArrowAltCircleDown, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Hero(params) {
    const navigate = useNavigate()
    const handleClick = ()=>{
        navigate('/contact-us')
        // console.log('click')
    }
    return(
        <>
       <div className="hero-main">
       <div className="main-hero">
            <div className="hero">
                <motion.div  animate={{ opacity: 1, y: 0, }} 

                initial={{ opacity: 0, y: 50}}
                 transition={{ duration: 1, ease:"easeInOut" }}
             
                //   transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
                className="hero-content">
                    <span className="hero-subtitle">
                    Empower Digital Innovation  
                  </span>
                    <h1
                    
                    className="hero-title">
                     Create Seamless Experiences                    
                     </h1>
                    <button className="hero-btn" onClick={handleClick}>
                        Get Started <FaArrowRight className="arr-icon"/>
                    </button>
                </motion.div>
                <div className="hero-image">
                    <motion.img 
                    initial={{ rotate:0, opacity:0, x:30}}
                    whileInView= {{opacity:1, x:0,
                        rotate:-2, 
                        // transition:{duration:2},
                        // border:"none", 
                       
                        transition: {
                             ease: "easeOut",
                            duration: 1,
                            delay: 0.5,
                            },
                        ease:"easeInOut",
                        type:'spring',
                        stiffness:100,

                        damping:15
 
                }}
                    // animate={{
                    //     rotate:-2,
                    //     transition: { duration: 2 }
                        
                    // }} 
                    whileHover={{ scale: 1.01 }}
                    src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-hero-image.jpg"
                    className="hero-img img-fluid "/>
                </div>
            </div>
        </div>
       </div>
        </>
    )
}

export default Hero