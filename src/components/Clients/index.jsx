import React, { useEffect, useState } from 'react';
import './style.css'
import axios from 'axios';
import { motion } from "framer-motion";


function Clients(params) {
    const [clients, setClients] = useState([])
    const fetchData=async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/clients/')
        setClients(response.data)
    }

    useEffect(()=>{
        fetchData()
    },[])
    return(
        <>
       <div className='main-clients'>
       <div className="clients-main">
            <div className="clients-title-wrapper">
                <h1 className='clients-title'>
                    WorldWide Trusted Clients
                </h1>
            </div>
            <motion.div initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 0.6 }}
             viewport={{ once: false, amount: 0.1 }}

            className="clients">
                {clients.map((data, index)=>(
                    <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    exit={{ opacity: 0, y: 50 }}
              
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.2, 
                      duration: 0.6,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                  //   viewport={{ once: true, amount: 0.2 }} 
                  viewport={{ once: false, amount: 0.2 }}
              
                    className='clients-logo' >
                    <img src={`https://aniket.pythonanywhere.com${data.image}`}
                    className='clients-logo-img img-fluid'/>
                </motion.div>
                ))}
           
            
                {/* <div className='clients-logo'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-brand-1.png'
                    className='clients-logo-img img-fluid'/>
                </div>
                <div className='clients-logo'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-brand-2.png'
                    className='clients-logo-img img-fluid'/>
                </div>
                <div className='clients-logo'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-brand-3.png'
                    className='clients-logo-img img-fluid'/>
                </div>
                <div className='clients-logo'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-brand-4.png'
                    className='clients-logo-img img-fluid'/>
                </div> */}
            </motion.div>
        </div>
       </div>
        </>
    )
}

export default Clients