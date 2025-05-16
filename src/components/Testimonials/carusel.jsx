import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaStar } from "react-icons/fa";

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
   
    initalslide:0
  };
  return (
    <Slider {...settings}>
     <div className="testimonials-card">
     <div className="testimonails-card-data">

<img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-test-1.png" 
  className='testimonal-img img-fluid'/>
   <p className="testimonial-txt">
   scelerisque netus auctor suscipit vehicula one pellentesque elementum vehicula
   adipiscing natoque tortor fermentum fermentum to pellentesque per interdum este mauris.
  </p>
   <span className="rating">
  <div className="rating1">
  <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div><div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
  </span>
        <div className="testimonials-author">
      <h5 className="testimonial-title">
      Florence R. Ochoa
      </h5>
      <p className="testimonails-prof">
      Sr. Executive
      </p>
  </div>
</div>
     </div>
     <div className="testimonials-card">
     <div className="testimonails-card-data">

<img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-test-1.png" 
  className='testimonal-img img-fluid'/>
   <p className="testimonial-txt">
   scelerisque netus auctor suscipit vehicula one pellentesque elementum vehicula
   adipiscing natoque tortor fermentum fermentum to pellentesque per interdum este mauris.
  </p>
   <span className="rating">
  <div className="rating1">
  <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div><div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
  </span>
        <div className="testimonials-author">
      <h5 className="testimonial-title">
      Florence R. Ochoa
      </h5>
      <p className="testimonails-prof">
      Sr. Executive
      </p>
  </div>
</div>
     </div>
     <div className="testimonails-card">
     <div className="testimonails-card-data">

<img src="https://bydos.themejunction.net/wp-content/uploads/2025/01/h3-test-1.png" 
  className='testimonal-img img-fluid'/>
   <p className="testimonial-txt">
   scelerisque netus auctor suscipit vehicula one pellentesque elementum vehicula
   adipiscing natoque tortor fermentum fermentum to pellentesque per interdum este mauris.
  </p>
   <span className="rating">
  <div className="rating1">
  <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
            <div className="rating1">
          <FaStar className="rating-icon"/>
      </div><div className="rating1">
          <FaStar className="rating-icon"/>
      </div>
  </span>
        <div className="testimonials-author">
      <h5 className="testimonial-title">
      Florence R. Ochoa
      </h5>
      <p className="testimonails-prof">
      Sr. Executive
      </p>
  </div>
</div>
     </div>
   
    </Slider>
  );
}
