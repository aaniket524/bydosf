import React, { useState } from "react";
import './style.css'
import { FaArrowRight } from "react-icons/fa6";
import EssentialFaq from "../EssentialFaq";

import axios from "axios";
function ContactForm(params) {
    const [submissionStatus, setSubmissionStatus] = useState(null); 
    const [error, setError] = useState({
        // email:'Email is required.',
        // phone_number:'Phone number must be 10 digits.'
    })
    // step-1: state for each input field which is bydefault null
    const [formData, setFormData] = useState(
        {
        name: "",
        email: "",
        phone_number: "",
        message: "",
        website:'',
        }
    )
    //step-2 handling  user input change
    const handleChange = (e)=>{
       
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        // setFormData({...formData,[e.target.name]: e.target.value});
        // console.log("Form Data:", formData);
        if (error[name]) {
            // Remove the specific field error after correction with delay
            setTimeout(() => {
                setError((prev) => {
                    const updated = { ...prev };
                    delete updated[name];
                    return updated;
                });
            }, 3000); // error disappears after 3 seconds
        }
    }
     
        const handleSubmit = async (e) => {
            e.preventDefault();
            setSubmissionStatus('success');

            setTimeout(() => {
                setSubmissionStatus(null);
            }, 5000);
            const newErrors = {}

            if(!formData.name.trim()) newErrors.name = "Name is Required."
            if(!formData.email.trim()) newErrors.email = "Email is Required."
            // if(!formData.website.trim()) newErrors.website = "Website URL is Required."
            if(!formData.message.trim()) newErrors.message = "Message is Required."
            if(!formData.phone_number.trim()) newErrors.phone_number = "Phone Number is Required."

            //email patterns
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if(formData.email &&  !emailPattern.test(formData.email)){
                newErrors.email = "Enter a valid email address";
            }
            // Phone number pattern (simple 10 digit validation)
            const phonePattern = /^[0-9]{10}$/;
            if (formData.phone_number && !phonePattern.test(formData.phone_number)) {
            newErrors.phone_number = "Phone number must be 10 digits";
            }
            // Set errors if any
            if (Object.keys(newErrors).length > 0) {
                setError(newErrors);
                setSubmissionStatus(null);
                setTimeout(() => {
                    setSubmissionStatus(null);
                }, 5000);
                return;
            }

            setError({}); // Clear previous errors
            try {
                console.log("Submitting form with data:", formData);
            //   const response = await axios.post('https://aniket.pythonanywhere.com/api/contactform/', formData);
              const response = await axios.post('https://aniket.pythonanywhere.com/api/contactform/', formData); 
              console.log('Success:', response.data);
              setSubmissionStatus('success');
              setFormData({ 
                // Reset the form on success
                name: "",
                email: "",
                phone_number: "",
                message: "",
                website: '',
              });
            } catch (error) {
              console.error('Error submitting form:', error);
              setSubmissionStatus('error');
              // Optionally, handle different error scenarios and display messages to the user
            }
          };
        
    return(
        <>
       <div className="main-contactform">
       <div className="contactform-main">
            <div className="contact-form-container">
                <div className="contact-images">
                    <img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/contact-img.jpg"
                    className="img-fluid contact-img"/>
                </div>
                <div className="contactform">
                <p className="form-subtitle">
                get in touch
                </p>
                <h4 className="form-title">
                more about service?
                </h4>
                <form onSubmit={handleSubmit}>
                <div className="form-fields">
                <div className="form-detials">
                        <textarea type="text"  placeholder="Enter your message"
                         name = "message" value={formData.message} onChange={handleChange} required/>
                         {error.message && <p className="error">{error.message}</p>}

                    </div>
                    <div className="form-detials">
                        <input 
                        type="text" placeholder="Enter your domain name" 
                        // type="url"
                        // placeholder="Enter your domain name"
                        name = "website" value={formData.website} onChange={handleChange}/>
                        {/* {error.message && <p className="error">{error.message}</p>} */}
                    </div>
                    <div className="form-detials">
                        <input type="number" placeholder="Enter your Number"
                         name = "phone_number" value={formData.phone_number} onChange={handleChange} required/>
                         {error.phone_number && <p className="error">{error.phone_number}</p>}
                    </div>
                    <div className="form-detials">
                        <input type="email" placeholder="Enter your email"
                         name = "email" value={formData.email} onChange={handleChange} required/>
                         {error.email && <p className="error">{error.email}</p>}
                    </div>
                    <div className="form-detials">
                        <input type="text" placeholder="First Name"
                         name = "name" value={formData.name} onChange={handleChange} required
                        />
                        {error.name && <p className="error">{error.name}</p>}
                    </div>
                   
                    <div className="form-submission">
                        <button className="submitbtn" type="submit">Submit Now <FaArrowRight className="fafaicons"/></button>
                        {submissionStatus === 'success' && (
                            <p className="success-msg">✅ Thank you! We’ll be in touch soon.</p>
                        )}
                        {submissionStatus === 'error' && (
                            <p className="error-msg">❌ Something went wrong. Please try again.</p>
                        )}
                    </div>
                </div>
                </form>
            </div>
            </div>
            <div className="gogole">
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11712.37055102332!2d77.03973715573945!3d28.44249566230134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1866a021dca3%3A0x48747b8bb3b2100f!2sSector%2039%2C%20Gurugram%2C%20Haryana%20122003!5e1!3m2!1sen!2sin!4v1769327549569!5m2!1sen!2sin"
  width="600"
  height="450"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
></iframe>            </div>
            <EssentialFaq/>
        </div>
       </div>
        </>
    )
}

export default ContactForm