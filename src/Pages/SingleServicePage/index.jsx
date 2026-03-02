import React, { useEffect, useState } from "react";
import './style.css';
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowRight, faX } from "@fortawesome/free-solid-svg-icons";
// import { faFacebook, faInstagram, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";
// import AllPageHeader from "../AllPageHeader";
import { Link, useParams } from "react-router-dom";
import { FaArrowDown, FaArrowRight, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import Process from "../../components/Process";
import HomeFaq from "../../components/HomeFaq";
import EssentialFaq from "../../components/EssentialFaq";
import axios from "axios";

function SingleServicePage(){
    const {slug} = useParams()
    const [services, setServices]  = useState([])
    const [allServices, setAllServices] = useState([]);
    const[activeIndex, setActiveIndex] = useState(2);

    const fetchData= async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/services/')
        const allPosts = response.data
        setAllServices(allPosts)
        const match = allPosts.filter(item=>item.slug === slug)
        setServices(match)
    }
    useEffect(()=>{
        fetchData()
        console.log("Single service data: ", services);

    },[slug])

    const handleClick = (index) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };
    return(
        <>
        {/* <AllPageHeader title="Services"
        breadcrumb={`Home / Services / SingleService`}/> */}

        <div className="singleservicepage">
       
            <div className="singleservice  container-fluid">
                <div className="ssp-c ">
                    <div className="ssp-cc1 ">
                        <h3 className="servies-list">Serivces List</h3>
                        
                        {
                            allServices.map((s)=>(
                           <Link to={`/services/${s.slug}`}>
                             <div key={s.id} className={`service-list`}>
                            <div className={`service-item`} key={s.id} >
                                <h3 className={`s-item`}>{s.service_name}</h3>
                            </div>
                            <div className={`service-item-icon${s.slug===slug ?' active-slug':''} `}>
                                <FaArrowRight className="s-icons"/>
                            </div>
                        </div>
                           </Link>
                            ))
                        }
                           
                    </div>
                    <div className="ssp-c2 col-12">
                        <div className="sss-p ">
                        <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/feature_images.png"
                        className="ssp-image-proj img-fluid"/>
                        <h3 className="proj-esti">
                        do you need project estimate?
                        </h3>
                        <div className="btns">
                            <Link to ='/contact-us'>
                            <button className="proj-esti-btn">Book Now </button>
                            </Link>
                        </div>                
                        </div>
                    </div>
                    <div className="ssp-c3 col-12">
                        <h3 className="social-uicons">
                            Follow Us
                        </h3>
                        <div className="fa-fa-icons">
                        <div className="fa-icons">
                            <FaFacebook className="fa-fb-icon"/>
                        </div>
                        <div className="fa-icons">
                            <FaInstagram className="fa-fb-icon"/>
                        </div>
                        <div className="fa-icons">
                            <FaLinkedin className="fa-fb-icon"/>
                        </div>
                        <div className="fa-icons">
                            <FaTwitter className="fa-fb-icon"/>
                        </div>
                        </div>
                    </div>
                </div>
                <div className="ssp-c1 ">
                <div className="ss-c ">
                    {services.map((data)=>(
                        <div className="serviced-title">
                        <h1 className="service-p-title">
                            {data.title_main}
                        </h1>
                        <p className="service-p-p1" dangerouslySetInnerHTML={{__html:data.desc}}>
                            </p>
                        <img src={`https://aniket.pythonanywhere.com${data.banner_image}`}
                        className="service-p-img1 img-fluid"/>
                        <div className="service-content" 
                    ></div>

                       
                        <h3 className="service-p-title2">{data.title_2}
                        </h3>
                        <div className="service-p-p1" dangerouslySetInnerHTML={{__html:data.desc_2}}>
                    </div>
                    <h3 className="service-p-title2">{data.title_3}
                        </h3>
                        <div className="service-p-p1" dangerouslySetInnerHTML={{__html:data.desc_3}}>
                    </div>
                  
                    <h3 className="service-p-title2">{data.title_4}
                        </h3>
                        <div className="service-p-p1" dangerouslySetInnerHTML={{__html:data.desc_4}}>
                    </div>
                    </div>
                    ))}
                        
                        <div className="essential-faq-mains">
                                    <div className="essential-faq">
                                    <span className="ef-subtitle">
                                     essential faq
                                    </span>
                                    <h1 className="ef-title">
                                    client general ask
                                    </h1>
                                    </div>
                                    <div className='essentialfaq'>
                                    {services.map((e)=>(
                                        e.faqs.map((faq,index)=>(
                                            <div className='homefaq-container-content' onClick={() => handleClick(index)} key={e.id}>
                                            <div className='homefaq-question' >
                                                <h4 className='homefaq-ques'>
                                                {faq.question}
                                                </h4>
                                                <div className={`homefaq-icons ${activeIndex === index ?'active' : ''}`}>
                                                {activeIndex === index?<FaArrowRight className='homefaq-icon'/>: <FaArrowDown className='homefaq-icon'/>}
                                            </div>
                                            </div>
                                            
                                            <p className={`homefaq-txt ${activeIndex === index?'active':''}`} dangerouslySetInnerHTML={{__html: faq.answer}}>
                                                                
                                            </p>
                                        </div>
                                        ))
                                    ))}
                                </div>
                                  </div>
                    </div>
                </div>
            </div>
            
        </div>

       
        </>

    )
}

export default SingleServicePage;