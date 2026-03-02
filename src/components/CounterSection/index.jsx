import React, { useState } from "react";
import './style.css'
import CountUp from 'react-countup';
import ScrollTrigger from "react-scroll-trigger";


function CounterSection(params) {
    const [isVisible, setIsVisible] = useState(false)
    return(<>
   <div className="main-countersection">
   <div className="countersection-main">
        <div className="countersection">
            <div className="counter-inner-section">
                <div className="counter-icons">
                    <div className="counter-icon">
                        <img src="https://www.svgrepo.com/show/513117/chart-pie.svg"
                        className="img-fluid counter-icon-img"/>
                    </div>
                </div>
                <div className="counter-content">
                    <h4 className="counter-title">
                        <CountUp
                        start={0}
                        end={13}
                        duration={4}
                        delay={2}/>
                        
                        </h4>
                    <p className="counter-subtitle">Running Project
                    </p>
                </div>
            </div>
            <div className="counter-inner-section">
                <div className="counter-icons">
                    <div className="counter-icon">
                        <img src="https://www.svgrepo.com/show/436262/task.svg"
                        className="img-fluid counter-icon-img"/>
                    </div>
                </div>
                <div className="counter-content">
                    <h4 className="counter-title"> <CountUp
                        start={2}
                        end={3}
                        duration={4}
                        delay={2}/>K</h4>
                    <p className="counter-subtitle">Projects Done
                    </p>
                </div>
            </div>
            <div className="counter-inner-section">
                <div className="counter-icons">
                    <div className="counter-icon">
                        <img src="https://www.svgrepo.com/show/307400/marketing-happy-person-happiness.svg"
                        className="img-fluid counter-icon-img"/>
                    </div>
                </div>
                <div className="counter-content">
                    <h4 className="counter-title"> <CountUp
                        start={1}
                        end={2}
                        duration={4}
                        delay={2}/>K</h4>
                    <p className="counter-subtitle">Happy clients 
                    </p>
                </div>
            </div>
            <div className="counter-inner-section">
                <div className="counter-icons">
                    <div className="counter-icon">
                        <img src="https://www.svgrepo.com/show/201382/awards-sports-and-competition.svg"
                        className="img-fluid counter-icon-img"/>
                    </div>
                </div>
                <div className="counter-content">
                    <h4 className="counter-title"> <CountUp
                        start={1}
                        end={93}
                        duration={4}
                        delay={2}/></h4>
                    <p className="counter-subtitle">International Projects 
                    </p>
                </div>
            </div>
        </div>
    </div>
   </div>
    </>)
}
export default CounterSection