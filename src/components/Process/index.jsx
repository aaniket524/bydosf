import React from 'react';
import './style.css'

function Process(params) {
    return(<>
    <div className='process-main'>
        <p className='process-subtitle'>
        work process
        </p>
        <h4 className='process-title'>
        OUR DIGITAL GROWTH PROCESS
        </h4>
        <div className='process'>
            <div className='process-inner1'>
                <div className='process-extra-layer'>
                <div className='process-inner-img1'>
                    <img src="https://www.svgrepo.com/show/494478/bulb-idea-light.svg"
                    className='img-fluid process-main-img'/>
                </div>
                </div>
                <div className='process-inner-txt'>
                    <h4 className='process-inner-title'>
                    Ideation
                    </h4>
                    <p className='process-inner-text'>
We brainstorm powerful digital concepts aligned with your business goals, audience behavior, and market trends to create impactful digital marketing strategies that stand out.
                    </p>
                </div>
            </div>
            <div className='process-inner2'>
                <div className='process-extra-layer'>
                <div className='process-inner-img2'>
                    <img src="https://www.svgrepo.com/show/261547/research.svg"
                    className='img-fluid process-main-img'/>
                </div>
                </div>
                <div className='process-inner-txt'>
                    <h4 className='process-inner-title'>
                    research
                    </h4>
                    <p className='process-inner-text'>
                    Our team conducts deep market research, competitor analysis, keyword research, and audience insights to build data-backed campaigns with maximum ROI potential.</p>
                </div>
            </div>
            <div className='process-inner3'>
                <div className='process-extra-layer'>
                <div className='process-inner-img3'>
                    <img src="https://www.svgrepo.com/show/200158/shapes-triangle.svg"
                    className='img-fluid process-main-img'/>
                </div>
                </div>
                <div className='process-inner-txt'>
                    <h4 className='process-inner-title'>
                    design
                    </h4>
                    <p className='process-inner-text'>
                    We craft conversion-focused UI/UX design, website creatives, branding assets, and marketing visuals that enhance user engagement and strengthen brand identity.</p>
                </div>
            </div>
             <div className='process-inner4'>
               <div className='process-extra-layer'>
               <div className='process-inner-img4'>
                    <img src="https://www.svgrepo.com/show/513103/rocket.svg"
                    className='img-fluid process-main-img'/>
                </div>
               </div>
                <div className='process-inner-txt'>
                    <h4 className='process-inner-title'>
                    Launch

                    </h4>
                    <p className='process-inner-text'>
                    From SEO optimization and paid ad deployment to performance tracking, we execute and launch campaigns with precision—ensuring measurable growth and consistent results.</p>
                </div>
            </div>
        </div>
    </div>
    </>)
}

export default Process;