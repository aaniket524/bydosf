import React, { useEffect, useState } from "react";

import './style.css'
import { FaArrowDown, FaArrowRight } from "react-icons/fa6";
import axios from "axios";
import { motion } from 'framer-motion';


function EssentialFaq({ customFaqData = null, customApi = null }) {
     const [activeIndex, setActiveIndex] = useState(1);
     const [faq, setFaq] = useState([])
     useEffect(()=>{
        const fetchFaq = async()=>{
            if (customFaqData) {
                setFaq(customFaqData);
            } else if (customApi) {
                const response = await axios.get(customApi);
                setFaq(response.data);
            } else {
                const response = await axios.get('https://aniket.pythonanywhere.com/api/homefaq/');
                setFaq(response.data);
            }
        };
        fetchFaq();
     }, [customFaqData, customApi])
    //     const faq = [
    //         {
    //             id:1,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:2,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:3,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:4,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:5,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:6,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         },
    //         {
    //             id:7,
    //             title:' How have you been in the marketing industry?',
    //             des:'Accumsan pellentesque maecenas elementum laoreet fames pretium mollis cras class sagittis fermentum'
    //         }
    
    // ]
        const handleClick=(index)=>{
            if(activeIndex===index){
                setActiveIndex(null)
                // console.log("closed")
            }
            else{
                setActiveIndex(index);
                // console.log("clicked")
            }
            
        }
     
    return(
        <>
          <div className="essential-faq-main">
            <div className="essential-faq">
            <span className="ef-subtitle">
             essential faq
            </span>
            <h1 className="ef-title">
            client general ask
            </h1>
            </div>
            <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.1 }}
            className='essentialfaq'>
                               {faq.map((e, index)=>{
                                return(
                                    <motion.div
                                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    exit={{ opacity: 0, x: 50 }}
              
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.2, 
                      duration: 0.6,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                  //   viewport={{ once: true, amount: 0.2 }} 
                  viewport={{ once: false, amount: 0.2 }}
                                    className='homefaq-container-content' onClick={() => handleClick(index)} >
                                    <div className='homefaq-question' >
                                        <h4 className='homefaq-ques'>
                                        {e.ques}
                                        </h4>
                                        <div className={`homefaq-icons ${activeIndex === index ?'active' : ''}`}>
                                        {activeIndex === index?<FaArrowRight className='homefaq-icon'/>: <FaArrowDown className='homefaq-icon'/>}
                                    </div>
                                    </div>
                                    
                                    <p className={`homefaq-txt ${activeIndex === index?'active':''}`}>
                                    {e.ans}                       
                                    </p>
                                </motion.div>
                               
                               
            
                                )
                               })}
                            </motion.div>
          </div>

        </>
    )
}
export default EssentialFaq