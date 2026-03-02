import React, { useEffect, useState } from 'react';
import './style.css'
import { FaArrowDown, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

function HomeFaq(){
    const [isBoxOpen, setIsBoxOpen] = useState(0)
    const [activeIndex, setActiveIndex] = useState(1); 
    const [faq, setFaq] = useState([])

    const fetchData=async()=>{
        const response = await axios.get('https://aniket.pythonanywhere.com/api/homefaq/')
        setFaq(response.data)
    }
    useEffect(()=>{
        fetchData()
    },[])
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
            console.log("closed")
        }
        else{
            setActiveIndex(index);
            console.log("clicked")
        }
        
    }
    return(
        <>
        <div className='main-homefaq'>
        <div className='homefaq-main'>
            <div className="homefaq">
                <div className='homefaq-container1'>
                    <div className='homefaq-intro' >
                        <p className='homefaq-subtitle'>essential FAQ
                        </p>
                        <h4 className='homefaq-title'>Essential & important question for you
                        </h4>
                        <div className='homefaq-image'>
                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-faq-1.jpg'
                        className='homefaq-img img-fluid'/>
                    </div>
                    </div>
                    
                </div>
                <div className='homefaq-container2'>
                   {faq.map((e, index)=>{
                    return(
                        <div className='homefaq-container-content' onClick={() => handleClick(index)} key={e.id}>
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
                    </div>
                   
                   

                    )
                   })}
                </div>
            </div>
        </div>
        </div>
        </>
    )
}
export default HomeFaq