import { useState } from 'react'
import { useTheme } from '../Hooks/useTheme'
import BlogDescSlider from '../Slider/BlogDescSlider'
import './BlogDesc.css'
import BlogsMoudal from './BlogsMoudal'
import image1 from '../assets/blog-img-3.png'
import image2 from '../assets/portfolio-modal-img-1-copy.jpg'

export default function BlogDesc() {

  const {mode} = useTheme()
  const [moudalHeader , setMoudalHeader] = useState('')
  const [moudalSubTitle , setMoudalSubTitle] = useState('')
  const [showMoudal1 , setShowMoudal1] = useState(false)
  const [showMoudal2 , setShowMoudal2] = useState(false)
  const [showMoudal3 , setShowMoudal3] = useState(false)
  const [showMoudal4 , setShowMoudal4] = useState(false)
  const [showMoudal5 , setShowMoudal5] = useState(false)
  const [showMoudal6 , setShowMoudal6] = useState(false)
  const [showMoudal7 , setShowMoudal7] = useState(false)
  const [showMoudal8 , setShowMoudal8] = useState(false)
  const [img , setImg] = useState(image1)
  const [img2 , setImg2] = useState(image2)

  const closeHandle = () =>{
    setShowMoudal1(false)
    setShowMoudal2(false)
    setShowMoudal3(false)
    setShowMoudal4(false)
    setShowMoudal5(false)
    setShowMoudal6(false)
    setShowMoudal7(false)
    setShowMoudal8(false)
  }

  const showEventMoudal1 = () =>{
    setShowMoudal1(true)
    setImg(image2)
    setMoudalHeader(" September 12, 2023 Learn ")
    setMoudalSubTitle('How to Own Your Audience by Creating an Email List.')
  }
  const showEventMoudal2 = () =>{
    setShowMoudal2(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Education ")
    setMoudalSubTitle('Everything You Need to Know About Web Accessibility.')
  }
  const showEventMoudal3 = () =>{
    setShowMoudal3(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Skill ")
    setMoudalSubTitle('Some Tips to change Turn your life into Coding')
  }
  const showEventMoudal4 = () =>{
    setShowMoudal4(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Learn ")
    setMoudalSubTitle('How to Grow Your Coding Skill for 2024')
  }
  const showEventMoudal5 = () =>{
    setShowMoudal5(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Information ")
    setMoudalSubTitle('Best Freelance Client Management Softwares')
  }
  const showEventMoudal6 = () =>{
    setShowMoudal6(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Travel ")
    setMoudalSubTitle('Best Travel & Toursim Location fo Refresh your Mind')
  }
  const showEventMoudal7 = () =>{
    setShowMoudal7(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 Learn ")
    setMoudalSubTitle('the window know to say beside you')
  }
  const showEventMoudal8 = () =>{
    setShowMoudal8(true)
    setImg(image1)
    setMoudalHeader(" September 12, 2023 webdesign ")
    setMoudalSubTitle('Top 10 Toolkits for Deep Learning in 2021.')
  }

  return (
    <>
    {showMoudal1 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal2 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal3 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal4 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal5 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal6 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal7 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
    {showMoudal8 && <BlogsMoudal img = {img} moudalHeader = {moudalHeader} moudalSubTitle = {moudalSubTitle} closeHandle = {closeHandle}/>}
      <div className={`blog-desc ${mode}`}>
        <div className='blog-desc-header'>
          <h1 >Blogs</h1>
          <div></div>
        </div>
        <div className='blog-desc-items'>
          <BlogDescSlider showEventMoudal1 = {showEventMoudal1} showEventMoudal2 = {showEventMoudal2} showEventMoudal3 = {showEventMoudal3} showEventMoudal4 = {showEventMoudal4} showEventMoudal5 = {showEventMoudal5} showEventMoudal6 = {showEventMoudal6} showEventMoudal7 = {showEventMoudal7} showEventMoudal8 = {showEventMoudal8}/>
        </div>
        <div className='blog-desc-footer'>
          <p>© 2023 All Rights Reserved by <span>ib-themes. </span></p>
        </div>
      </div>
    </>
  )
}
