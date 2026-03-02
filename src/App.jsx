import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/hero'
import ExclusiveFeatures from './components/ExclusiveFeature'
import About from './components/About/about'
import Vision from './components/Vision'
import Achievements from './components/Achievements'
import Testimonials from './components/Testimonials'
import SuccessRating from './components/SuccessRating'
import Team from './components/Team'
import Etimate from './components/Etimate'
import HomeFaq from './components/HomeFaq'
import HomeBlogs from './components/HomeBlogs'
import Subscribe from './components/Subscribe'
import Footer from './components/Footer'
import Copyright from './components/Copyright'
import HomeProject from './components/HomeProject'
import ServiceSection from './components/ServiceSection'
import ContactForm from './components/ContactForm'
import { Route, Router, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import ContactPage from './Pages/ContactPage'
import ServicePage from './Pages/ServicePage'
import AboutPage from './Pages/AboutPage'
import ProjectPage from './Pages/ProjectPage'
import BlogPage from './Pages/BlogPage'
import SingleServicePage from './Pages/SingleServicePage'
import SingleProjectPage from './Pages/SingleProjectPage'
import SingleBlogPage from './Pages/SingleBlogPage'
import ScrollToTop from './components/ScrollTop'
import 'lenis/dist/lenis.css'
import BlogCard from './components/BlogCard'
import WhatsAppButton from './components/WhatsappButton'
import PrivacyPolicy from './Pages/PrivacyPage'

function App() {
// console.log(App) npx vite --host
//https://excalidraw.com/

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/contact-us' element={<ContactPage/>}/>
      <Route path='/services' element={<ServicePage/>}/>
      <Route path='/about' element={<AboutPage/>}/>
      <Route path='/projects' element={<ProjectPage/>}/>
      <Route path='/blogs' element={<BlogPage/>}/>
      <Route path='/singleservice' element={<SingleServicePage/>}/>
      <Route path='/singleproject' element={<SingleProjectPage/>}/>
      <Route path='/singleblog' element={<SingleBlogPage/>}/>
      <Route path='/blogs/:category/:slug' element={<SingleBlogPage/>}/>
      <Route path='/services/:slug' element={<SingleServicePage/>}/>
      <Route path="/projects/:category/:slug" element={<SingleProjectPage/>} />
      <Route path='/blogs/:category' element={<BlogCard/>}/>
      <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>


    </Routes>
    
    
    <Subscribe/>
    <Footer/>
    <Copyright/>
    <WhatsAppButton/>
    <ScrollToTop/>

    </>

  )
}

export default App
