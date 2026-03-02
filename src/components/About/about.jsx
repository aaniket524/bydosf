import React from 'react';
import './style.css'
import { FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from "framer-motion";
import { useRef } from "react";


function About(params) {
    const sectionRef = useRef(null);

    const isInView = useInView(sectionRef, {
        threshold: 0.2, 
        once: false,    
      });
    const navigate = useNavigate()
    const handleClick=()=>{
        navigate('/contact-us')
    }
    return(
        <>
       <div className='main-about'>
       <div className='about-main'>


<div className='about'>
    

  <div className='about-container'>
  <div  ref={sectionRef}  className="about-image-wrapper">
<motion.img 
initial={{ opacity: 0, x: -200 }}
// border="10px solid #d3ff2e"
animate={isInView ? { opacity: 1,x: 0, boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1) 0 -8px -30px rgba(255, 255, 255, 0.1)", } : { opacity: 0.1, x: -200, 
    // boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1) 0 -8px -30px rgba(255, 255, 255, 0.1)",
}} 
whileHover={{scale:1.02,  duration:.2}}
transition={{type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 1,
    duration: .3, ease: "easeInOut", delay: 0.3 }} src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-about-1.jpg" alt="About Main" 
className="about-main-image img-fluid" />
<motion.img 
initial={{ opacity: 0, y: 100 }}
whileHover={{scale:1.02,  duration:.2}}

animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
transition={{type: "spring",
    stiffness: 100,
    damping: 20,
    mass: 1,
    duration: .3, ease: "easeInOut", delay: 0.3 }} 
src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-about-2.jpg" alt="Badge" 
className="about-badge img-fluid" />
</div>

   <motion.div 
   whileInView={{ opacity: 1, y: 0, }} 

   initial={{ opacity: 0, y: 100}}
   exit={{ opacity: 0, y: -100}}
    transition={{ duration: 1, ease:"easeInOut" }}
   className='about-desc'>
   <span className='about-subtitle'>
    about company
    </span>
    <h1 className='about-title'
    // style={{overflow:'visible', whiteSpace:"wrap"}}
 
    >
    DELIVERING INNOVATIVE DIGITAL SOLUTIONS WITH CONFIDENCE
    </h1>
    <p className='about-para'>
    At <b>BR Tech World</b>, we specialize in creating smart, scalable, and user-focused digital solutions that empower businesses to grow. Our team combines creativity, strategy, and technology to deliver seamless experiences, ensuring your brand connects with the right audience while achieving measurable results.
    </p>
   <div className='about-card1'>

<div className='about-card-content'>
    <div className='about-card-image'>
        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-about-1.png"
        className='about-card-img img-fluid'/>
    </div>
    <div className='about-card-name'>
        <p className='about-card-user'>Word form ou founder
        </p>
        <p className='about-card-about'>With years of expertise in digital innovation, Sonja leads BR Tech World with a focus on strategy, creativity, and client success. Her vision ensures every project drives real impact and brand growth.</p>
    </div>
</div>

</div>
<div className='about__feature'>
<div className='about-features-m'>
<div className='about-features'>
 <div className='about-f-icon'> 
    <img src='https://www.svgrepo.com/show/367965/tick-outline.svg'
    className='img-fluid about-f-icon-1'/>
</div>
<div className='about-feature'>
    <p className='about-feature-p'>Maximizing Efficiency
    </p>
</div>
</div>
<div className='about-features'>
 <div className='about-f-icon'> 
    <img src='https://www.svgrepo.com/show/367965/tick-outline.svg'
    className='img-fluid about-f-icon-1'/>
</div>
<div className='about-feature'>
    <p className='about-feature-p'>Enhancing User Experience
    </p>
</div>
</div>
</div>
<div className='about-features-m'>
<div className='about-features'>
<div className='about-f-icon'> 
    <img src='https://www.svgrepo.com/show/367965/tick-outline.svg'
    className='img-fluid about-f-icon-1'/>
</div>
<div className='about-feature'>
    <p className='about-feature-p'>Driving Digital Innovation
    </p>
</div>
</div>
<div className='about-features'>
 <div className='about-f-icon'> 
    <img src='https://www.svgrepo.com/show/367965/tick-outline.svg'
    className='img-fluid about-f-icon-1'/>
</div>
<div className='about-feature'>
    <p className='about-feature-p'>Building Brand Trust
    </p>
</div>
</div>
</div>
</div>

<button className='about-btn' onClick={handleClick}>
Learn More <FaArrowRight className='about-icons'/>
</button>
   </motion.div>
  </div>
</div>
</div>
       </div>
        </>
    )
}

export default About