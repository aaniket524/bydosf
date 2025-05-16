import React from 'react';
import './style.css'

function Process(params) {
    return(<>
    <div className='process-main'>
        <p className='process-subtitle'>
        work process
        </p>
        <h4 className='process-title'>
        our design process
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
                    Pretium primis class lorem arcu ornare elite taciti ford phasellus decide tristique.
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
                    Pretium primis class lorem arcu ornare elite taciti ford phasellus decide tristique.
                    </p>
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
                    Pretium primis class lorem arcu ornare elite taciti ford phasellus decide tristique.
                    </p>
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
                    Pretium primis class lorem arcu ornare elite taciti ford phasellus decide tristique.
                    </p>
                </div>
            </div>
        </div>
    </div>
    </>)
}

export default Process;