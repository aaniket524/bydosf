import React, { useEffect, useState } from 'react';
import './style.css';
import Sidebar from '../../components/BlogCard/sidebar';
import { FaArrowRight, FaCalendar, FaComment, FaFacebook, FaLinkedin, FaPinterest, FaTwitter, FaUser, FaWhatsapp } from 'react-icons/fa';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function SingleBlogPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [commentData, setCommentData] = useState({
    message: '',
    website: '',
    email: '',
    name: ''
  });

  const handleChange = (e) => {
    setCommentData({ ...commentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!blog?.id) {
      console.error("Blog ID is missing, cannot submit comment.");
      return;
    }

    const payload = {
      ...commentData,
      blog: blog.id // ✅ Attach the blog ID here
    };

    try {
      const response = await axios.post('https://aniket.pythonanywhere.com/api/comments/create/', payload);
      console.log("Comment submitted:", response.data);
      alert("Comment submitted successfully!");
      // Optionally clear form
      setCommentData({
        message: '',
        website: '',
        email: '',
        name: ''
      });
    } catch (error) {
      console.error('Error submitting comment:', error.response?.data || error.message);
    }
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(`https://aniket.pythonanywhere.com/api/blogs/`);
      const allPosts = response.data;
      const match = allPosts.find((item) => item.slug === slug);
      setBlog(match);

      if (match) {
        const filtered = allPosts.filter(
          (item) => item.category === match.category && item.slug !== match.slug
        );
        const shuffled = filtered.sort(() => Math.random() - 0.5);
        setRelatedPosts(shuffled.slice(0, 2));
      }
    } catch (error) {
      console.error('Error fetching blog:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className='singleblogpage-main'>
      <div className='singleblogpage'>
        {blog ? (
          <div className='singleblogcontainer1'>
            {/* ... Blog content and related posts ... */}
            <div className='blogcard-image'>
            <img src={`https://aniket.pythonanywhere.com${blog.image}`}
               className='img-fluid blog-c-img'/>
               <div className='blog-card--categ'>
                <button className='blog-categ-name'>
                     {blog.category}
                </button>
               </div>                     
            </div>                              
            <div className='blogcard-contents'>
            <div className='upper-section'>
            <div className='author-details'>
            <p className='author-names'>
            <FaUser className='author-icon'/>{blog.author}  
            </p>
            </div>                                                         
            <div className='publish-details'>
            <p className='publish-time'>
            <FaCalendar className='calender-icon'/> {blog.formatted_date}
            </p>
            </div>
            <div className='comment-details'>
            <p className='comment-count'>
            <FaComment className='comment-icon'/> NO Comments
            </p>
            </div>
            </div>                       
            <div className='blog-main-content'>
            <h4 className='blog-card--title'>
           {blog.title} </h4>
           <div className='blog-descs'  dangerouslySetInnerHTML={{__html:blog.short_description}}
           >
           
           </div>
           <div className='blog-descs'  dangerouslySetInnerHTML={{__html:blog.content}}
           >
           
           </div>
            <p className='blog-card--desc'>
           
            </p>
            
                                   
            </div>
           </div>                                      
            <div className='singleblog-tagshare'>
                <div className='singleblog-taghare'>
                    <h4 className="share-txt">
                        Share:
                    </h4>
                </div>
               <div className='sshare'>
               <div className='shares-icon'>
                    <FaFacebook className='shares-icons'/>
                </div>
                <div className='shares-icon'>
                    <FaTwitter className='shares-icons'/>
                </div>
                <div className='shares-icon'>
                    <FaWhatsapp className='shares-icons'/>
                </div>
                <div className='shares-icon'>
                    <FaLinkedin className='shares-icons'/>
                </div>
                <div className='shares-icon'>
                    <FaPinterest className='shares-icons'/>
                </div>
               </div>
            </div>
            <div className='relatedpost-singleblog'>
                <h4 className='relatedpost'>Related Post</h4>
                <div className='rp-singleblog'>
                    {relatedPosts.map((data, index)=>(
                        <div className='sinnnere'  key={index}>
                                   <div className='sblogcard-image'>
                                        <img src={`https://aniket.pythonanywhere.com${data.image}`} 
                                        className='simg-fluid blog-c-img'/>
                                        <div className='sblog-card--categ'>
                                            <button className='sblog-categ-name'>
                                                {data.category}
                                            </button>
                                        </div>
                                    </div>
                                    <div className='sblogcard-contents'>
                                        <div className='supper-section'>
                                            <div className='sauthor-details'>
                                                <p className='sauthor-names'>
                                                <FaUser className='sauthor-icon'/> {data.author} 
                                                </p>
                                            </div>
                                            <div className='spublish-details'>
                                                <p className='spublish-time'>
                                                <FaCalendar className='scalender-icon'/> {data.formatted_date}  
                                                </p>
                                            </div>
                                            <div className='scomment-details'>
                                                <p className='scomment-count'>
                                                <FaComment className='scomment-icon'/> NO Comments
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='sblog-main-content'>
                                        <h4 className='sblog-card--title'>
                                        {data.title}
                                        </h4>
                                        
                                        <button className='sblogcard-read'>
                                            Full Article <FaArrowRight className='sfaaicon'/>
                                        </button>
                                    </div>
                    </div>
                    ))}
                     
                    {/* <div className='sinnnere'>
                                   <div className='sblogcard-image'>
                                        <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-7.jpg' 
                                        className='simg-fluid blog-c-img'/>
                                        <div className='sblog-card--categ'>
                                            <button className='sblog-categ-name'>
                                                Marketing
                                            </button>
                                        </div>
                                    </div>
                                    <div className='sblogcard-contents'>
                                        <div className='supper-section'>
                                            <div className='sauthor-details'>
                                                <p className='sauthor-names'>
                                                <FaUser className='sauthor-icon'/> BY BYDOS  
                                                </p>
                                            </div>
                                            <div className='spublish-details'>
                                                <p className='spublish-time'>
                                                <FaCalendar className='scalender-icon'/> Jan 5, 2025  
                                                </p>
                                            </div>
                                            <div className='scomment-details'>
                                                <p className='scomment-count'>
                                                <FaComment className='scomment-icon'/> NO Comments
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='sblog-main-content'>
                                        <h4 className='sblog-card--title'>
                                        Purus Face integer praesen sollicitudin Netus Odio comodo
                                        </h4>
                                        
                                        <button className='sblogcard-read'>
                                            Full Article <FaArrowRight className='sfaaicon'/>
                                        </button>
                                    </div>
                    </div> */}
           
                </div>
            </div>
            {/* Comment form */}
            <div className='comment-form'>
              <h4 className="c-form-title">Leave a Reply</h4>
              <p className='cform-alert'>
                Your email address will not be published. Required fields are marked *
              </p>
              <form onSubmit={handleSubmit}>
                <div className="form-fields">
                  <div className="form-detials">
                    <textarea
                      placeholder="Enter your Comment"
                      name="message"
                      value={commentData.message}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-detials">
                    <input
                      type="text"
                      placeholder="Enter your website"
                      name="website"
                      value={commentData.website}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-detials">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      value={commentData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-detials">
                    <input
                      type="text"
                      placeholder="Your Name"
                      name="name"
                      value={commentData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-submission">
                    <button className="submitbtn" type="submit">
                      Post Comment <FaArrowRight className="fafaicons" />
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <p>Loading blog post...</p>
        )}

        <div className='singleblogcontainer'>
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

export default SingleBlogPage;
