'use-client';
import './style.css'
import { useEffect, useRef, useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Hero from '../../components/Hero/hero'
import ExclusiveFeatures from '../../components/ExclusiveFeature'
import About from '../../components/About/about'
import Vision from '../../components/Vision'
import ServiceSection from '../../components/ServiceSection'
import Achievements from '../../components/Achievements'
import Testimonials from '../../components/Testimonials'
import HomeProject from '../../components/HomeProject'
import SuccessRating from '../../components/SuccessRating'
import Team from '../../components/Team'
import Etimate from '../../components/Etimate'
import HomeFaq from '../../components/HomeFaq'
import HomeBlogs from '../../components/HomeBlogs'
import Subscribe from '../../components/Subscribe'
import Footer from '../../components/Footer'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import HomeProjects from '../../components/HomeProject/homeproject'
import { ReactLenis, useLenis } from 'lenis/react'

// import { useEffect, useRef } from 'react'

function HomePage() {
  // const lenis = useLenis(({scroll})=>{

  // })
  // useLenis(({ scroll }) => {
  //   console.log('Current scroll:', scroll);
  // });
  const lenisRef = useRef()
  
  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time)
    }
  
    const rafId = requestAnimationFrame(update)
  
    return () => cancelAnimationFrame(rafId)
  }, [])
  
  // useEffect(() => {
  //   const lenis = new Lenis({
  //     duration: 1.5,
  //     easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  //     smooth: true,
  //     direction: 'vertical',
  //     gestureOrientation: 'vertical',
  //     smoothTouch: true,
  //   })

  //   const raf = (time) => {
  //     lenis.raf(time)
  //     requestAnimationFrame(raf)
  //   }

  //   requestAnimationFrame(raf)

  //   // window.lenis = lenis

  //   return () => {
  //     lenis.destroy()
  //   }
  // }, [])
  return (
    <>
    <ReactLenis  root options={{ autoRaf: false }} ref={lenisRef}>
<div className='homepage'>
<Hero/>
<ExclusiveFeatures/>
<About/>
<Vision/>
<ServiceSection limit={3}/>
<Achievements/>
<Testimonials/>
<HomeProjects/>
<SuccessRating/>
<Team/>
<Etimate/>
<HomeFaq/>
<HomeBlogs/>
</div>
</ReactLenis>
    </>

  )
}

export default HomePage
