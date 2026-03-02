import React, { useEffect, useState } from "react";
import './style.css';
import { FaArrowRight, FaBookmark, FaComment } from "react-icons/fa";
import axios from "axios";
import { Link } from "react-router-dom";

import { motion } from "framer-motion";

function HomeBlogs() {
    const [blogs, setBlog]= useState([])
    const fetchData = async () => {
        try {
          const response = await axios.get('https://aniket.pythonanywhere.com/api/blogs/');
          const blogsData = response.data.slice(0, 3);
          setBlog(blogsData);
        } catch (error) {
          console.error('Error fetching data:', error);
        }

    }
    
    useEffect(()=>{
        fetchData()
    },[])
    return (
        <div className="main-homeblog">
            <div className="homeblogs-main">
            <div className='homeblogs-headings'>
                <p className='homeblogs-subtitle'>featured articles</p>
                <h4 className='homeblogs-title'>recent updated articles</h4>
            </div>
            <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 0.6 }}
             viewport={{ once: false, amount: 0.1 }}
            className="homeblogs">
                {blogs.map((data, index)=>(
                    <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    exit={{ opacity: 0, y: 50 }}
              
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.2, 
                      duration: 0.6,
                      type: "spring",
                      stiffness: 100,
                      damping: 15,
                    }}
                  //   viewport={{ once: true, amount: 0.2 }} 
                  viewport={{ once: false, amount: 0.2 }}
              
                     className="blog-style-2" >
                    <div className="blog-image-wrapper">
                        <img
                            src={`https://aniket.pythonanywhere.com${data.image}`}
                            alt="blog"
                            className="blog-image"
                        />
                    </div>
                    <div className="blog-content">
                        <div className='hblogs-abt'>
                            <div className="hblogs-category">
                                <FaBookmark /> {data.category}
                            </div>
                            
                            <div className="hblogs-category">
                                <FaComment /> No Comments
                            </div>
                        </div>
                        <h4 className="hblogs-title">
                            {data.title}
                        </h4>
                     
                       
                        <button className="hblogs-btn">
                        <Link to={`/blogs/${data.category.toLowerCase(
)}/${data.slug}`}> Full Article <FaArrowRight className="faarrow" />  </Link>
                        </button>
                      
                    </div>
                </motion.div>
                ))}
                
                {/* <div className="blog-style-2">
                    <div className="blog-image-wrapper">
                        <img
                            src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-6.jpg'
                            alt="blog"
                            className="blog-image"
                        />
                    </div>
                    <div className="blog-content">
                        <div className='hblogs-abt'>
                            <div className="hblogs-category">
                                <FaBookmark /> Marketing
                            </div>
                            <div className="hblogs-category">
                                <FaComment /> No Comments
                            </div>
                        </div>
                        <h4 className="hblogs-title">
                            Purus Face integer praesen sollicitudin Netus
                        </h4>
                        <button className="hblogs-btn">
                            Full Article <FaArrowRight className="faarrow" />
                        </button>
                    </div>
                </div>
                <div className="blog-style-2">
                    <div className="blog-image-wrapper">
                        <img
                            src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-4.jpg'
                            alt="blog"
                            className="blog-image"
                        />
                    </div>
                    <div className="blog-content">
                        <div className='hblogs-abt'>
                            <div className="hblogs-category">
                                <FaBookmark /> Marketing
                            </div>
                            <div className="hblogs-category">
                                <FaComment /> No Comments
                            </div>
                        </div>
                        <h4 className="hblogs-title">
                            Purus Face integer praesen sollicitudin Netus
                        </h4>
                        <button className="hblogs-btn">
                            Full Article <FaArrowRight className="faarrow" />
                        </button>
                    </div>
                </div> */}
            </motion.div>
        </div>
        </div>
    );
}

export default HomeBlogs;
