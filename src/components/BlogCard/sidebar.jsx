import React, { useEffect, useState } from 'react'
import './sidebar.css'
import { FaCalendar, FaSearch } from 'react-icons/fa'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Sidebar({ setQuery }) {
    const[post, setPost] = useState([])
    const [categories, setCategories] = useState([])
    const [isLoading, setIsLoading] = useState(true);

    const handleInputChange = (e) => {
        setQuery(e.target.value.toLowerCase());
      };
      const fetchData = async () =>{
    try{
            const response = await axios.get('https://aniket.pythonanywhere.com/api/blogs')
            const maindata = response.data
            const shuffled = maindata.sort(()=> Math.random()-0.5)
            const relatedPosts = shuffled.slice(0, 3);
            setPost(relatedPosts)
            
            const categoryCount = {};
            maindata.forEach(post=>{
                if(categoryCount[post.category]){
                    categoryCount[post.category] += 1;
    
                }else {
                    categoryCount[post.category] = 1;
                }
            })
            const categoryList = Object.entries(categoryCount).map(([name, count]) => ({
                name,
                count
            }));
            setCategories(categoryList); 
    
        }
        catch (error) {
            console.error("Error fetching data:", error);
          } finally {
            setIsLoading(false); 
          }
    };
   
    useEffect(()=>{
        fetchData()
    },[])

    return(
        <>
        <div className='main-sidebar'>
        <div className='sidebar-main'>
            <div className='sidebar'>
                <div className='searchbar'>
                    <input type='text' placeholder='Search here' 
                     onChange={handleInputChange} 
                     />
                    <div className='search-icons'>
                    <FaSearch className='search-icon'/>
                    </div>
                </div>
            </div>
        </div>
        <div className='trending-post'>
            <h4 className='trending-posts'>Trending Posts</h4>
            <div className='trending-post-container'>
                {isLoading ? (
                    <p>Trending Posts are loading...</p>
                ) : post.length === 0 ? (
                    <p>No Trending Post found.</p>
                ) :(
                post.map((relatedPosts, index)=>(
                     <div className='tp-container' key={index}>
                     <div className='tp-img'>
                         <img src={`https://aniket.pythonanywhere.com${relatedPosts.image}`}
                         className='img-fluid trending-image'/>
                     </div>
                     <div className='tp-content'>
                     {/* <p className='publish-time'>
                     <FaCalendar className='calender-icon'/> {data.formatted_date}  
                     </p>   */}
                     <h4 className='tp-title'>
                        <Link to={`/blogs/${relatedPosts.category.toLowerCase()}/${relatedPosts.slug}`}>
                     {relatedPosts.title}
                     </Link>
                     </h4>                    
                                              
                     </div>
                     </div>

                )))}
                {/* <div className='tp-container'>
                <div className='tp-img'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-1-150x150.jpg'
                    className='img-fluid trending-image'/>
                </div>
                <div className='tp-content'>
                <p className='publish-time'>
                <FaCalendar className='calender-icon'/> Jan 5, 2025  
                </p>  
                <h4 className='tp-title'>
                Velit scelerisque curabitur cras pretium...
                </h4>                    
                                         
                </div>
                </div>
                <div className='tp-container'>
                <div className='tp-img'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-1-150x150.jpg'
                    className='img-fluid trending-image'/>
                </div>
                <div className='tp-content'>
                <p className='publish-time'>
                <FaCalendar className='calender-icon'/> Jan 5, 2025  
                </p>  
                <h4 className='tp-title'>
                Velit scelerisque curabitur cras pretium...
                </h4>                    
                                         
                </div>
                </div>
                <div className='tp-container'>
                <div className='tp-img'>
                    <img src='https://bydos.themejunction.net/wp-content/uploads/2025/01/blog-img-1-150x150.jpg'
                    className='img-fluid trending-image'/>
                </div>
                <div className='tp-content'>
                <p className='publish-time'>
                <FaCalendar className='calender-icon'/> Jan 5, 2025  
                </p>  
                <h4 className='tp-title'>
                Velit scelerisque curabitur cras pretium...
                </h4>                    
                                         
                </div>
                </div> */}
            </div>
        </div>
        <div className="category-section">
        <h4 className='trending-posts'>Categories</h4>
       {isLoading ? (
    <p>Categories are loading...</p>
  ) : categories.length === 0 ? (
    <p>No categories found.</p>
  ) : (
    categories.map((category, index) => (
      <div className='categorysection-main' key={index}>
        <div className='cs-name'>
          <Link to={`/blogs/${category.name.toLowerCase()}`}>
            <p className='cs--name' onClick={() => setQuery(category.name.toLowerCase())}>
              {category.name}
            </p>
          </Link>
        </div>
        <div className='cs-counter'>
          <p className='cs--counter'>({category.count})</p>
        </div>
      </div>
    ))
  )}
{/*            
            <div className='categorysection-main'>
                <div className='cs-name'>
                    <p className='cs--name'>
                        Marketing
                    </p>
                </div>
                <div className='cs-counter'>
                    <p className='cs--counter'>
                        (3)
                    </p>
                </div>
            </div>
            <div className='categorysection-main'>
                <div className='cs-name'>
                    <p className='cs--name'>
                        Marketing
                    </p>
                </div>
                <div className='cs-counter'>
                    <p className='cs--counter'>
                        (3)
                    </p>
                </div>
            </div>
            <div className='categorysection-main'>
                <div className='cs-name'>
                    <p className='cs--name'>
                        Marketing
                    </p>
                </div>
                <div className='cs-counter'>
                    <p className='cs--counter'>
                        (3)
                    </p>
                </div>
            </div> */}
        </div>

        </div>
           </>
    )
}
export default Sidebar