import React from "react";
import './style.css'
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

function Copyright(params) {
    return(<>
    <div className="main-copyright">
    <div className="maxx">
   <div className="copyright">
            <div className="copyright-inner1">
                <p className="copyright-txt">
                Bydos © 2024 All Rights Reserved.
                </p>
            </div>
            <div className="copyright-inner2">
                <img src='https://bydos.themejunction.net/wp-content/themes/bydos/assets/images/logo/primary-logo.png'
                className="img-fluid cpyright-logo"/>
            </div>
            <div className="copyright-inner3">
                <div className="">
                <p className="follow-copy">Follow us:
                </p>
                </div>
                <div className="foot-icons">
                    <FaFacebook className="fafaicon"/>
                    <FaInstagram className="fafaicon"/>
                    <FaLinkedin className="fafaicon"/>
                </div>
            </div>
        </div>
   </div>
    </div>
    </>)
}
export default Copyright