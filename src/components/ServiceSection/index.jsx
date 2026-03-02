import React, { useEffect, useState } from "react";
import './style.css'
import { FaArrowRight, FaArrowRightArrowLeft } from "react-icons/fa6";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";



function ServiceSection({limit = null}){
    const [service, setService] = useState([])
    const [visibleServices, setVisibleServices] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);


    const fetchData = async () => {
    try {
        const response = await axios.get('https://aniket.pythonanywhere.com/api/services/');
        const allData = response.data;
        // const allData = limit ? response.data.slice(0, limit) : response.data;
        setService(allData);
        if (limit){
            setVisibleServices(allData.slice(0, limit))
        }
        else{
            setVisibleServices(allData)
        }
    } catch (error) {
        console.error("Error fetching services:", error);
    }
    }
    useEffect(()=>{
        fetchData()
    },[limit])

    useEffect(()=>{
        if(!limit || service.length<=limit)
            return;
        const interval = setInterval(()=>{
        const nextIndex  = (currentIndex + limit) % service.length;
        const nextSlice = service.slice(nextIndex, nextIndex + limit);
            if (nextSlice.length < limit) {
                setVisibleServices([
                    ...nextSlice,
                    ...service.slice(0, limit - nextSlice.length)
                ]);}
                else {
                    setVisibleServices(nextSlice);
                }
                setCurrentIndex(nextIndex);

        }, 15000)
        return () => clearInterval(interval);

    },  [service, currentIndex, limit])
    return(
        <>
       <div className="main-servicesection">
       <div className="servicesection-main">
        <span className="ef-subtitle">
                exclusive servces
            </span>
            <h1 className="ef-title">
            our popular services
            </h1>
            <motion.div 
  initial={{ opacity: 0.2 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: false, amount: 0.01 }}
            className="servicesection">
  {(limit ? visibleServices : service).map((data, index) => (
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

      className="service-card"
    >
      <div className="service-main-image">
        <img 
          src={`https://aniket.pythonanywhere.com${data.thumbnail_image}`} 
          className="img-fluid service-main-img" 
        />
      </div>

      <div className="service-main-content">
        <div className="service-main-icon">
          <img 
            src={`https://aniket.pythonanywhere.com${data.icon_image}`} 
            className="img-fluid service-main-icon-img" 
          />
        </div>

        <div className="service-main-content-inner">
          <div className="service-card-name">
            <h4 className="service-naame">
              <Link to={`${data.slug}`}>
                {data.service_name}
              </Link>
            </h4>
          </div>
          <div className="service-redirect-cons">
            <Link to={`/services/${data.slug}`}>
              <FaArrowRight className="service-redirect-icon" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  ))}
 
{/* 
                <div className='service-card'>
                    <div className="service-main-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/service-img-1-795x760.jpg"
                        className="img-fluid service-main-img"/>
                    </div>
                   
                    <div className="service-main-content">
                    <div className='service-main-icon'>
                        <img src="https://www.svgrepo.com/show/383392/pen-tool-vector-curves.svg"
                        className="img-fluid service-main-icon-img"/>

                    </div>
                       <div className="service-main-content-inner">
                       <div className="service-card-name">
                            <h4 className="service-naame">
                                Branding
                            </h4>
                        </div>
                        <div className="service-redirect-cons">
                            <FaArrowRight className="service-redirect-icon"/>
                        </div>
                       </div>
                    </div>
                </div>


                <div className='service-card'>
                    <div className="service-main-image">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/service-img-5-795x760.jpg"
                        className="img-fluid service-main-img"/>
                    </div>
                   
                    <div className="service-main-content">
                    <div className='service-main-icon'>
                        <img src="https://www.svgrepo.com/show/383392/pen-tool-vector-curves.svg"
                        className="img-fluid service-main-icon-img"/>

                    </div>
                       <div className="service-main-content-inner">
                       <div className="service-card-name">
                            <h4 className="service-naame">
                                Branding
                            </h4>
                        </div>
                        <div className="service-redirect-cons">
                            <FaArrowRight className="service-redirect-icon"/>
                        </div>
                       </div>
                    </div>
                </div> */}
            </motion.div>
        </div>
       </div>
        </>
    )
}

export default ServiceSection