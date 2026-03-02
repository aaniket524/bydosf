import React, { useEffect, useState, useRef } from "react";
import './style.css'
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AnimatePresence, easeInOut } from "framer-motion";
import { useInView } from "framer-motion";


import { motion } from "framer-motion";

function ExclusiveFeatures(params) {
    const ref = useRef(null);
const inView = useInView(ref, { once: true });
    const navigate = useNavigate()
    const handleClick=()=>{
        navigate('/about')
    }
    const [feature, setFeature] = useState([])
        const fetchData=async()=>{
        const response =  await axios.get('https://aniket.pythonanywhere.com/api/homeabouts/')
            setFeature(response.data)
        }
        useEffect(()=>{
            fetchData()
        },[])
        const itemVariants = {
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          };
    return(
        
        <>
       <div className="main-exc">
       <div className="exclusivefeatures-main">
            <motion.span 
           whileInView={{ opacity: 1, y:0 }}

           initial={{ opacity: 0, y:30 }}
           transition={{ duration: 1,  ease: "easeInOut" }}
           exit={{ opacity: 0 }}
            className="ef-subtitle">
                exclusive feature
            </motion.span>
            <motion.h1
            whileInView={{ opacity: 1, y:0 }}

            initial={{ opacity: 0, y:30 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            exit={{ opacity: 0, }}
             className="ef-title">
            What We Offer
            </motion.h1>

            <div className="ef-cards">
            {/* <AnimatePresence> */}

                {feature && feature.map((data,i )=>(
                    <motion.div  
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                
                    whileHover={{scale:1.03, backgroundColor: "#d3ff2e", borderColor:"black", 
                        border:"1px solid black ",
                        boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",}}
                        whileTap="tap"
                 
                    transition={{ delay: i * 0.1, duration: 1, ease: "easeInOut" }}
                    exit={{ opacity: 0, y: 20, ease:"easeInOut" }}
                    className="ef-card">
                        <div className="ef-card-main-img">
                            <img src={`https://aniket.pythonanywhere.com${data.image}`}
                            className="ef-image img-fluid"/>
                        </div>
                        <h3 className="ef-title-s">
                            {data.title}
                        </h3>
                        <p className="ef-content">
                        {data.desc}
                        </p>
                        <button className="ef-btn"  
                      
                        onClick={handleClick}>
                            <img 
                           
                            
                            src='https://www.svgrepo.com/show/505831/arrow-right.svg'
                            className="ef-btn-img img-fluid"/>
                        </button>
                </motion.div>
                ))}
                {/* </AnimatePresence> */}

                
                {/* <div className="ef-card">
                        <div className="ef-card-main-img">
                            <img src="https://www.svgrepo.com/show/301724/choices-order.svg"
                            className="ef-image img-fluid"/>
                        </div>
                        <h3 className="ef-title-s">
                        Better Decision Making
                        </h3>
                        <p className="ef-content">
                        Nisle volutpat urna itae enim augue nascetur nascetur tacitis non quis erat tempor
                        </p>
                        <button className="ef-btn"  onClick={handleClick}>
                            <img src='https://www.svgrepo.com/show/505831/arrow-right.svg'
                            className="ef-btn-img img-fluid"/>
                        </button>
                </div>
                <div className="ef-card">
                        <div className="ef-card-main-img">
                            <img src="https://www.svgrepo.com/show/301724/choices-order.svg"
                            className="ef-image img-fluid"/>
                        </div>
                        <h3 className="ef-title-s">
                        Better Decision Making
                        </h3>
                        <p className="ef-content">
                        Nisle volutpat urna itae enim augue nascetur nascetur tacitis non quis erat tempor
                        </p>
                        <button className="ef-btn" onClick={handleClick}>
                            <img src='https://www.svgrepo.com/show/505831/arrow-right.svg'
                            className="ef-btn-img img-fluid"/>
                        </button>
                </div>
                <div className="ef-card">
                        <div className="ef-card-main-img">
                            <img src="https://www.svgrepo.com/show/301724/choices-order.svg"
                            className="ef-image img-fluid"/>
                        </div>
                        <h3 className="ef-title-s">
                        Better Decision Making
                        </h3>
                        <p className="ef-content">
                        Nisle volutpat urna itae enim augue nascetur nascetur tacitis non quis erat tempor
                        </p>
                        <button className="ef-btn" onClick={handleClick}>
                            <img src='https://www.svgrepo.com/show/505831/arrow-right.svg'
                            className="ef-btn-img img-fluid"/>
                        </button>
                </div> */}
            </div>
        </div>
       </div>
        </>
    )
}

export default ExclusiveFeatures