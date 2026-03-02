import React, { useState } from 'react';
import './style.css';
import { FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

function Subscribe(params) {
    const [submissionStatus, setSubmissionStatus] = useState(null); 
    const [formData, setFormData] = useState({ email: "",   agreeToTerms: false,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Submitting form with data:", formData);
            const response = await axios.post('https://aniket.pythonanywhere.com/api/subscribe/', formData); 
            console.log('Success:', response.data);
            setSubmissionStatus('success');
            setFormData({ email: "",  agreeToTerms: false  }); // Reset the form
            setTimeout(() => {
                setSubmissionStatus(null);
            }, 5000);
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmissionStatus('error');
            setTimeout(() => {
                setSubmissionStatus(null);
            }, 3000);
        }
    };
    return(
        <>
        <div className='main-subscribe'>
        <div className='subscribe-main'>
            <div className='subscribe'>
                <div className='subscribe-container1'>
                <div className='subscribe-container-inner'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="90" height="69" viewBox="0 0 90 69" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M87.6031 39.2518C87.6595 39.3081 87.7128 39.3673 87.7628 39.4294L88.2441 40.0289L53.373 38.7359C52.8187 38.7189 52.2917 38.4911 51.8996 38.099C51.5075 37.7068 51.2797 37.1799 51.2627 36.6256L49.9697 1.7793L50.562 2.23248C50.6271 2.28245 50.6889 2.33666 50.7468 2.39478L87.6031 39.2518Z" fill="#D3FF2E"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M19.1166 56.8592H43.0227C43.3022 56.8592 43.5703 56.9702 43.7679 57.1678C43.9656 57.3655 44.0766 57.6336 44.0766 57.9131C44.0766 58.1926 43.9656 58.4606 43.7679 58.6583C43.5703 58.8559 43.3022 58.967 43.0227 58.967H19.1166C18.8371 58.967 18.569 58.8559 18.3714 58.6583C18.1737 58.4606 18.0627 58.1926 18.0627 57.9131C18.0627 57.6336 18.1737 57.3655 18.3714 57.1678C18.569 56.9702 18.8371 56.8592 19.1166 56.8592ZM33.3299 47.1683C33.3299 47.4478 33.2189 47.7159 33.0212 47.9135C32.8236 48.1112 32.5555 48.2222 32.276 48.2222H18.6668C18.3873 48.2222 18.1192 48.1112 17.9215 47.9135C17.7239 47.7159 17.6129 47.4478 17.6129 47.1683C17.6129 46.8888 17.7239 46.6208 17.9215 46.4231C18.1192 46.2255 18.3873 46.1144 18.6668 46.1144H32.276C32.4145 46.1142 32.5516 46.1413 32.6796 46.1942C32.8075 46.2471 32.9238 46.3247 33.0217 46.4226C33.1196 46.5205 33.1972 46.6368 33.2501 46.7648C33.303 46.8927 33.3301 47.0299 33.3299 47.1683ZM23.422 37.2586C23.422 37.5381 23.311 37.8062 23.1133 38.0039C22.9157 38.2015 22.6476 38.3125 22.3681 38.3125H1.45825C1.17874 38.3125 0.910675 38.2015 0.71303 38.0039C0.515384 37.8062 0.404348 37.5381 0.404348 37.2586C0.404348 36.9791 0.515384 36.7111 0.71303 36.5134C0.910675 36.3158 1.17874 36.2047 1.45825 36.2047H22.3679C22.6474 36.2047 22.9155 36.3158 23.1131 36.5134C23.3108 36.7111 23.4218 36.9791 23.4218 37.2586H23.422ZM0 19.5896C0.000418137 19.3102 0.111589 19.0424 0.309144 18.8448C0.506698 18.6472 0.774521 18.5361 1.05391 18.5357H21.2659C21.5454 18.5357 21.8135 18.6467 22.0111 18.8443C22.2087 19.042 22.3198 19.31 22.3198 19.5896C22.3198 19.8691 22.2087 20.1371 22.0111 20.3348C21.8135 20.5324 21.5454 20.6435 21.2659 20.6435H1.05391C0.774549 20.643 0.506781 20.5318 0.309246 20.3342C0.111711 20.1367 0.00051075 19.8689 0 19.5896ZM63.4275 66.0339C63.3936 66.0671 63.3573 66.0986 63.3199 66.13L62.3819 40.8282L87.6217 41.7635C87.5472 41.8881 87.4574 42.0028 87.3542 42.1048L63.4282 66.0339H63.4275ZM23.9663 29.1769L60.8233 66.0339C60.941 66.1518 61.0746 66.2527 61.2201 66.3338L60.2716 40.7502L53.3088 40.4925C52.3137 40.4515 51.3705 40.0378 50.6663 39.3336C49.9621 38.6294 49.5484 37.6862 49.5074 36.6911L49.2497 29.7287L23.6661 28.7801C23.7477 28.9254 23.8487 29.059 23.9662 29.1771L23.9663 29.1769ZM47.8935 2.64294C47.9967 2.54091 48.1116 2.45136 48.2357 2.37612L49.1721 27.615L23.8697 26.6771C23.902 26.6419 23.9335 26.6051 23.9667 26.5717L47.8935 2.64294ZM87.3549 39.4999C87.4028 39.5488 87.4483 39.5987 87.4889 39.6491L53.3861 38.3844C52.9205 38.3704 52.4778 38.1791 52.1484 37.8498C51.819 37.5204 51.6278 37.0777 51.6138 36.6121L50.3486 2.51138C50.4014 2.55192 50.4515 2.59593 50.4986 2.64311L87.3549 39.4999ZM51.99 1.15307C51.2481 0.414588 50.244 0 49.1972 0C48.1504 0 47.1462 0.414588 46.4043 1.15307L22.4749 25.0804C21.7359 25.822 21.3209 26.8263 21.3209 27.8733C21.3209 28.9202 21.7359 29.9245 22.4749 30.6661L59.3319 67.5228C60.0729 68.2629 61.0774 68.6786 62.1247 68.6786C63.172 68.6786 64.1765 68.2629 64.9176 67.5228L88.8461 43.5961C89.5851 42.8545 90 41.8502 90 40.8033C90 39.7563 89.5851 38.7521 88.8461 38.0104L51.99 1.15307Z" fill="#0A0E1A"></path></svg>

                </div>
                <div className='subscribe-inner'>
                <h3 className='subscribe-title'>Get every update in your inbox Subscribe newsletter
                </h3>

                </div>
            </div>
           <div className='subscribe-container2'>
           <form onSubmit={handleSubmit}>

                <div className='subscribe-input'>
                    <div className='s-inputs'>
                    <input placeholder='Enter Email*' name='email' type='email' value={formData.email} onChange={handleChange} required></input>
                    </div>
                    <div className='s-btns'  type='submit'>
                    <button className='btnss'  type='submit'> 
                    <svg class="icon-one" width="26" height="14" viewBox="0 0 26 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18.8692 0L17.7111 1.13693L22.8647 6.19608H0V7.80397H22.8647L17.7111 12.8631L18.8692 14L26 6.99997L18.8692 0Z" fill="#57595C"></path>
      </svg>
                     </button>

                    </div>
                </div>
                <div className='check'>
                <input type='checkbox'  
                id="agreeToTerms"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={(e) =>
                    setFormData({ ...formData, agreeToTerms: e.target.checked })
                }
                required>
                                </input>
                <label> I agree Terms & Conditions.</label>
                {submissionStatus === 'success' && (
                                <p className='success-message'>Thanks for Subscribing!</p>
                            )}
                            {submissionStatus === 'error' && (
                                <p className='error-message'>Oops! Something went wrong.</p>
                            )}
                </div>
                </form>
            </div>
          
           
        
        </div>
       </div>
        </div>
        </>
    )
}

export default Subscribe;