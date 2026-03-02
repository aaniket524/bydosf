import React, { useEffect, useState } from 'react';
import './style.css';
import { FaPerson } from 'react-icons/fa6';
import { FaArrowRight, FaCalendar, FaComment, FaUser } from 'react-icons/fa';
import Sidebar from './sidebar';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import nomatch from '../../assets/nomatch.png'

function BlogCard(params) {
    const navigate = useNavigate()
    const { category } = useParams(); 
    const [query, setQuery] = useState('')
    const [blog, setBlog]= useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [fetchError, setFetchError] = useState(null);

    const fetchData=async()=>{
        try{
            setIsLoading(true)
            const response = await axios.get('https://aniket.pythonanywhere.com/api/blogs/')
            setBlog(response.data)
            setFetchError(null);
        }catch (error) {
            // console.error("Failed to fetch blog data:", error);
            setFetchError("Failed to load blog posts.");
          }finally {
            setIsLoading(false); 
          }
        
    }
//       const filteredBlogs = blog.filter((data) =>
//     data.title.toLowerCase().includes(query) || data.category.toLowerCase().includes(query)
//   );
const handleBack=()=>{
    navigate('/blogs    ')
}
const handleBlogBack = () => {
    setQuery(''); 
    navigate('/blogs');
  };
const filteredBlogs = blog.filter((data) => {
    const matchesCategory = category
      ? data.category.toLowerCase() === category.toLowerCase()
      : true;
  
    const matchesQuery = query
      ? data.title.toLowerCase().includes(query) || data.category.toLowerCase().includes(query)
      : true;
  
    return matchesCategory && matchesQuery;
  });
//   useEffect(() => {
//     setQuery('');
//   }, [category]);
    useEffect(()=>{
        fetchData()
    },[])
    const isValidCategory = blog.some(
        (b) => b.category.toLowerCase() === category?.toLowerCase()
      );
      
      if (category && !isValidCategory) {
        return (
          <div className='no-results'>
            <h1 className='nothing-found'>Invalid Category</h1>
            <p className='nothing'>
              The category "<strong>{category}</strong>" does not exist.
            </p>
            <button className='redirect-blogs' onClick={handleBack}>
                Go Back to Blogs
            </button>
          </div>
        );
      }

     
    return(
        <>
        <div className='blogcard-main'>
            <div className='blogcard'>
               <div className='blog-cardd'>
              
                {isLoading?  (
          <div className='loading-screen'>
            <img src={nomatch} className='img-fluid blog-c-img'/>
            {/* <h2>Loading blog posts...</h2> */}
          </div>
        ): fetchError ? (
            <div className='innnere'>
              <h2>{fetchError}</h2>
            </div>
          ):blog.length ===0 ?  (
            <div className='no-results'>
              <h2>No blog posts available yet.</h2>
            </div>
          ):filteredBlogs.length === 0 ? (
            <div className="no-results">
              <h1 className='nothing-found'>No matching posts</h1>
              <p className='nothing'>
                Sorry, no posts match your search term:
                <br />
                <strong>"{query}"</strong>
              </p>
              <button className='redirect-blogs' onClick={handleBlogBack}>
                Reset Search
              </button>
            </div>
          ):
                filteredBlogs.length > 0 ?
                filteredBlogs.map((data, index)=>(
 <div className='innnere' key={index}>
 <div className='blogcard-image'>
      <img src={`https://aniket.pythonanywhere.com${data.image}`}
      className='img-fluid blog-c-img'/>
      <div className='blog-card--categ'>
          <button className='blog-categ-name'>
              {data.category}
          </button>
      </div>
  </div>
  <div className='blogcard-contents'>
      <div className='upper-section'>
          <div className='author-details'>
              <p className='author-names'>
              <FaUser className='author-icon'/> {data.author}  
              </p>
          </div>
          <div className='publish-details'>
              <p className='publish-time'>
              <FaCalendar className='calender-icon'/> {data.formatted_date} 
              </p>
          </div>
          <div className='comment-details'>
              <p className='comment-count'>
              <FaComment className='comment-icon'/> NO Comments
              </p>
          </div>
      </div>
  </div>
  <div className='blog-main-content'>
      <h4 className='blog-card--title'>
        {data.title}      </h4>
      <div className='blog-excert' dangerouslySetInnerHTML={{__html:data.short_description}}>
       </div>
   <Link to={`/blogs/${data.category.toLowerCase()}/${data.slug}`}>
   <button className='blogcard-read'>
          Full Article <FaArrowRight className='faaicon'/>
      </button></Link>
  </div>
 </div>
                ))
                : 
                (
                    <div className="no-results">
                        <h1 className='nothing-found'>
                        Nothing Found
                        </h1>
                    <p className='nothing'>Sorry, but nothing matched your search terms. Please try again with some different keywords.
                       <br/>
                       <span>"{query}"</span>
                    </p>
                    <button className='redirect-blogs' onClick={handleBlogBack}>
                Go Back to Blogs
            </button>
                  </div>
                
            )
            }
              
               {/* <div className='innnere'>
               <div className='blogcard-image'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-7.jpg' 
                    className='img-fluid blog-c-img'/>
                    <div className='blog-card--categ'>
                        <button className='blog-categ-name'>
                            Marketing
                        </button>
                    </div>
                </div>
                <div className='blogcard-contents'>
                    <div className='upper-section'>
                        <div className='author-details'>
                            <p className='author-names'>
                            <FaUser className='author-icon'/> BY BYDOS  
                            </p>
                        </div>
                        <div className='publish-details'>
                            <p className='publish-time'>
                            <FaCalendar className='calender-icon'/> Jan 5, 2025  
                            </p>
                        </div>
                        <div className='comment-details'>
                            <p className='comment-count'>
                            <FaComment className='comment-icon'/> NO Comments
                            </p>
                        </div>
                    </div>
                </div>
                <div className='blog-main-content'>
                    <h4 className='blog-card--title'>
                    Purus Face integer praesen sollicitudin Netus Odio comodo
                    </h4>
                    <p className='blog-card--desc'>
                    Porta ac enim ut dui porttitor bibendum accumsan sagittis sagitts faucibus placerat parturien corper justo. Sociosqu natoque amet. 
                    Semper non aliquet parturient vestibulum diam and core fringilla metus bibendum rhoncus hendrerit eget...
                    </p>
                    <button className='blogcard-read'>
                        Full Article <FaArrowRight className='faaicon'/>
                    </button>
                </div>
               </div> */}
               </div>
               
               <div className='blogsidebar'>
            <Sidebar setQuery={setQuery} />
            </div>
            </div>
           
        </div>
        </>
    )
}

export default BlogCard