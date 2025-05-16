import React from 'react';
import './style.css'
import { FaArrowRight } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Etimate(params) {
    const navigate = useNavigate()
    const handleClick=()=>{
        navigate('/contact-us')
    }
    return(
        <>
        <div className='main-etimate'>
        <div className='etimate-main'>
            <div className='etimate'>
                <div className='etimate-container1'>
                    <h1 className='etimate-title'>
                    Let’s Create an Amazing idea & Project Together
                    </h1>
                </div>
                <div className='etimate-container2'>
                    <button className='etimate-btn' onClick={handleClick}>Free Estimate <FaArrowRight className='etimate-btnicon'/></button>
                </div>
            </div>
        </div>
        </div>
        </>
    )
}

export default Etimate