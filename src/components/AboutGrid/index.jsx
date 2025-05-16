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
                            <li>Building brands with purpose and passion
                            </li>
                            <li> Mastering the Art of Conversion
                            </li>
                            <li>Creative solutions improve your business!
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

                        unique strategy growth business sales
                        </h4>
                        <p className='aboutgrid-para'>Dapien sem magna vel hendrerit dolars tellus arcu 
                        porttitoy proin lectus ligula belits erate imperdiet dictum disclose dolor porttitor sem dictum condimentum integer 
                        penatibus massa. Leo sit netus augue on ridiculus volutpat tincidunt molestie facilisist
                        </p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )

}

export default AboutGrid