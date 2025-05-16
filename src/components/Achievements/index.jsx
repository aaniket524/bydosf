import React from "react";
import './style.css'
import { motion } from "motion/react";

function Achievements(params) {
    return(
        <>
      <div className="main-achievements">
      <div className="achievements-main">
            <div className='achievements'>
                <div className="achievements-container1">
                    <motion.img 
                    whileInView={{ opacity: 1, x:0 }}
                    initial={{ opacity: 0, x:30 }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                    exit={{ opacity: 0, x:30 }}
                    src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-success-1.jpg'
                    className="achievements-img img-fluid"/>

                </div>
                <motion.div 
                 whileInView={{ opacity: 1, x:0 }}
                 initial={{ opacity: 0, x:30 }}
                 transition={{ duration: 1, delay:0.4,ease: "easeInOut" }}
                 exit={{ opacity: 0, x:30 }}
                className='achievements-container2'>
                    <div classname = 'achievements-subtitle'>
                        <p className="achiement-subtitle">our achievement
                        </p>
                        <h3 className="achievements-title">
                        our Solution Designed for the Success
                        </h3>
                        <div 
                       
                        className='achievments-counts'>
                            <motion.div 
                             whileHover={{background:"#d3ff2e",        
                                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
                                scale:1.02
                                }}
                                transition={{
                                    type:"spring",
                                    damping:'13',
                                    stiffness:"100"
                                }}
                            className='achievments-card'>
                                <div className="counters">
                                    <h1 className="a-count">20</h1>
                                </div>
                                <div className='count-title'>
                                    <p>Years<br/> of experience </p>
                                </div>
                            </motion.div>
                            <motion.div 
                            whileHover={{background:"#d3ff2e",        
                                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
                                scale:1.02
                                }}
                                transition={{
                                    type:"spring",
                                    damping:'13',
                                    stiffness:"100"
                                }}
                            className='achievments-card'>
                                <div className="counters">
                                    <h1 className="a-count">2K</h1>
                                </div>
                                <div className='count-title'>
                                    <p>Happy<br/> Global Clients</p>
                                </div>
                            </motion.div>
                            <motion.div 
                            whileHover={{background:"#d3ff2e",        
                                boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
                                scale:1.02
                                }}
                                transition={{
                                    type:"spring",
                                    damping:'13',
                                    stiffness:"100"
                                }}
                            className='achievments-card'>
                                <div className="counters">
                                    <h1 className="a-count">5K</h1>
                                </div>
                                <div className='count-title'>
                                    <p>Simple<br/> Projects Done</p>
                                </div>
                            </motion.div>
                            <motion.div
                            whileHover={{background:"#d3ff2e",        
                            boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
                            scale:1.02
                            }}
                            transition={{
                                type:"spring",
                                damping:'13',
                                stiffness:"100"
                            }}
                            className='achievments-card'>
                                <div className="counters">
                                    <h1 className="a-count">15</h1>
                                </div>
                                <div className='count-title'>
                                    <p>Winning<br/> Global Rewards</p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
      </div>
        </>
    )
}
export default Achievements