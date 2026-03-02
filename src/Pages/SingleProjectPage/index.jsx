import React, { useEffect, useState } from "react";
import './style.css';
import axios from "axios";
import { useParams } from "react-router-dom";
function SingleProjectPage(){
    const slug = useParams()
    const [project, setProject] = useState([]);
    const fetchData= async()=>{
        try {
            const response = await axios.get('https://aniket.pythonanywhere.com/api/projects/');
            const projectSlug = slug.slug;
            const match = response.data.find(item => item.slug === projectSlug); 
            setProject(match);
        } catch (error) {
            console.error('Error fetching project data:', error);
        }
    }
    useEffect(()=>{
        fetchData()
    },[])
    return(
        <>
        {project? (
 <div className="singleprojectpage-main">
 <div className="singleproject-container">
     <p className="singleproject-categ">
     {project.category}
     </p>
     <h4 className="singleproject-main-title">
     {project.title}
     </h4>
     <p className="singleproject-descrp">
    {project.description}
     </p>

     {/* <p className="singleproject-descrp">
     Fermentum per curabitur ideation risus sagittis habitant parturient magnis 
     bibendum gravida accumsan scelerisque volutpat dictum aliquet augue scelerisque 
     integer justo sem duis vulputate placerat pretium mattis mollis vehicula hack bibendum 
     odio rutrum ridiculus dapibus malesuada
     </p> */}
     </div>
    <div className="singleproject-containers">
    <div className="singleproject-details">
         <div className="singleproject-inner-details">
             <p className="singleproject-inner-subtitle">Name</p>
             <h4 className="singleproject-inner-title">{project.handler_name}
             </h4>
         </div>
         <div className="singleproject-inner-details">
             <p className="singleproject-inner-subtitle">Category
             </p>
             <h4 className="singleproject-inner-title">{project.client}
             </h4>
         </div>
         <div className="singleproject-inner-details">
             <p className="singleproject-inner-subtitle">Date</p>
             <h4 className="singleproject-inner-title">{project.starting_date}
             </h4>
         </div>
         <div className="singleproject-inner-details">
             <p className="singleproject-inner-subtitle">Location</p>
             <h4 className="singleproject-inner-title">{project.location}
             </h4>
         </div>
         <div className="singleproject-inner-details">
             <p className="singleproject-inner-subtitle">Duration</p>
             <h4 className="singleproject-inner-title">{project.time_duration}
             </h4>
         </div>
     </div>
    </div>
     <div className="mockup-image">
         <img src={`${project.banner_image1}`}
         className="img-fluid mockup-inner-img"/>
     </div>
     {/* <h4 className="singleproject-inner-title">
         project overview
         </h4> */}
     <div className="singleproject-containe" dangerouslySetInnerHTML={{__html:project.projectoverview}}>
        
 
     {/* <h4 className="singleproject-inner-title">
        report analysis
        </h4>
        <p className="singleproject-descrp">
         Scelerisque integer justo sem duis nice vulputate placerat pretium mattis mollis 
         vehicula hack bibendum odio rutrum ridiculus dapibus malesuada pellentesque venenatis 
         ete aliquet erat lobortis lectus feugiat sociosqu penatibus fringilla condimentum tristique
          dapibus. Metus hymenaeos interdum facilisi lacinia eleifend convallis, congue senectus, faucibus
           maecenas quis. Morbi for cose sodales ullamcorper sagittis curabitur este torquent, sem tempus 
           dolor vitae fringilla facilisi.
         </p> */}
          {/* <h4 className="singleproject-inner-title">
         project overview
         </h4>
         <p className="singleproject-descrp">
         Scelerisque integer justo sem duis nice vulputate placerat pretium mattis mollis 
         vehicula hack bibendum odio rutrum ridiculus dapibus malesuada pellentesque venenatis 
         ete aliquet erat lobortis lectus feugiat sociosqu penatibus fringilla condimentum tristique
          dapibus. Metus hymenaeos interdum facilisi lacinia eleifend convallis, congue senectus, faucibus
           maecenas quis. Morbi for cose sodales ullamcorper sagittis curabitur este torquent, sem tempus 
           dolor vitae fringilla facilisi.
         </p> */}
        {/* <div className="singleporject-list">
        <ul >
             <li>
             Sed nisl fusce est consequat mollis habitasse facilisi rutrum nisle.
             </li>
             <li>
             Sed nisl fusce est consequat mollis habitasse facilisi rutrum nisle.
             </li>
             <li>
             Sed nisl fusce est consequat mollis habitasse facilisi rutrum nisle.
             </li>
         </ul>
        </div> */}

     </div>
     <div className="singleproject-containe" dangerouslySetInnerHTML={{__html:project.report_analyis}}>
     </div>
     <div className="mockup-image">
         <img src={`${project.banner_image2}`}
         className="img-fluid mockup-inner-img"/>
     </div>
     <div className="singleproject-containe" dangerouslySetInnerHTML={{__html:project.result}}>
     </div>
     {/* <div className="singleproject-containers">
        <h4 className="singleproject-inner-title">
        Project Results 
        </h4>
        <p className="singleproject-descrp">
         Scelerisque integer justo sem duis nice vulputate placerat pretium mattis mollis 
         vehicula hack bibendum odio rutrum ridiculus dapibus malesuada pellentesque venenatis 
         ete aliquet erat lobortis lectus feugiat sociosqu penatibus fringilla condimentum tristique
          dapibus. Metus hymenaeos interdum facilisi lacinia eleifend convallis, congue senectus, faucibus
           maecenas quis. Morbi for cose sodales ullamcorper sagittis curabitur este torquent, sem tempus 
           dolor vitae fringilla facilisi.
         </p>

     </div> */}

</div>
        ):
        (<p> An error occured </p>)
        }
       
        </>
    )
}

export default SingleProjectPage