import React from 'react';
import './style.css'

function AboutGrid(params) {
    return(
        <>
        <div className='aboutgrid-main'>
            <div className='aboutgrid'>
                <div className='aboutgrid-container1'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/ab-inner-1.jpg'
                    className='img-fluid aboutgrid-img'/>

                    <div className='aboutgrid-content'>
                        <h4 className='aboutgrid-title'>
                        Crafting Marketing that Ignites Engagement & growth business sales
                        </h4>
                        <ul>
                            <li>Strategic Digital Marketing Solutions
                            </li>
                            <li> Brand Building & Online Presence Growth
                            </li>
                            <li>Conversion-Focused Lead Generation
                            </li>
                            <li>Data-Driven Growth & Performance Marketing
                            </li>
                        </ul>
                    </div>
                </div>
                <div className='aboutgrid-container2'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/ab-inner-2.jpg'
                    className='img-fluid aboutgrid-img'/>

                    <div className='aboutgrid-content'>
                        <p className='aboutgrid-subtitle'>About ethics
                        </p>
                        <h4 className='aboutgrid-title-main'>

                        Smart Digital Marketing Solutions
                        </h4>
                        <p className='aboutgrid-para'>At Brtech World, we are a performance-focused digital marketing agency helping brands grow through smart strategy, data-driven execution, and innovative technology. From SEO, social media marketing, PPC advertising, and content marketing to website development and branding, we create digital solutions that deliver measurable business results.</p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )

}

export default AboutGrid