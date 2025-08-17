import { useTheme } from '../Hooks/useTheme'
import { NavLink } from 'react-router-dom'
import './WorksDesc.css'
import { useState } from 'react'
import workImg1 from '../assets/work-img-1.png'
import workImg2 from '../assets/work-img-2.png'
import workImg3 from '../assets/work-img-3.png'
import workImg4 from '../assets/work-img-4.png'
import workImg5 from '../assets/work-img-5.png'
import workImg6 from '../assets/work-img-6.png'
import PortfolioMoudal from './PortfolioMoudal'

export default function WorksDesc() {

    const {mode} = useTheme()
    const [mockup , setMockup] = useState("works-desc-item-mockup")
    const [graphicDesign , setGraphicDesign] = useState("works-desc-item-graphic-Design")
    const [logo , setLogo] = useState("works-desc-item-logo")
    const [moudalHeader , setMoudalHeader] = useState("")
    const [showMoudal1 , setShowMoudal1] = useState(false)
    const [showMoudal2 , setShowMoudal2] = useState(false)
    const [showMoudal3 , setShowMoudal3] = useState(false)
    const [showMoudal4 , setShowMoudal4] = useState(false)
    const [showMoudal5 , setShowMoudal5] = useState(false)
    const [showMoudal6 , setShowMoudal6] = useState(false)

    const mockupHandle = () => {
        setMockup("works-desc-item-mockup")
        setLogo("none")
        setGraphicDesign("none")
    }

    const graphicDesignHandle = () => {
        setGraphicDesign("works-desc-item-graphic-Design")
        setMockup("none")
        setLogo("none")
    }

    const logoHandle = () => {
        setLogo("works-desc-item-logo")
        setMockup("none")
        setGraphicDesign("none")
    }

    const allHandle = () => {
        setMockup("works-desc-item-mockup")
        setGraphicDesign("works-desc-item-graphic-Design")
        setLogo("works-desc-item-logo")
    }

    const moudalOpen1 = () =>{
        setShowMoudal1(!showMoudal1)
        setMoudalHeader("Chul Urina")
    }

    const moudalOpen2 = () =>{
        setShowMoudal2(!showMoudal2)
        setMoudalHeader("Aura Dione")
    }
    
    const moudalOpen3 = () =>{
        setShowMoudal3(!showMoudal3)
        setMoudalHeader("T-Shirt Design")
    }

    const moudalOpen4 = () =>{
        setShowMoudal4(!showMoudal4)
        setMoudalHeader("Packaging Box")
    }

    const moudalOpen5 = () =>{
        setShowMoudal5(!showMoudal5)
        setMoudalHeader("Modern Bag Design")
    }

    const moudalOpen6 = () =>{
        setShowMoudal6(!showMoudal6)
        setMoudalHeader("Chul urina")
    }

    const closeHandle = () =>{
        setShowMoudal1(false)
        setShowMoudal2(false)
        setShowMoudal3(false)
        setShowMoudal4(false)
        setShowMoudal5(false)
        setShowMoudal6(false)
    }

    const card= [
        {
            cardId : "1",
            cardImg : workImg1,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Chul urina",
            cardEvent : moudalOpen1,
            className : mockup,
        },
        {
            cardId : "2",
            cardImg : workImg2,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Aura Dione",
            cardEvent : moudalOpen2,
            className : mockup
        },
        {
            cardId : "3",
            cardImg : workImg3,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Aura Dione",
            cardEvent : moudalOpen3,
            className : mockup
        },
        {
            cardId : "4",
            cardImg : workImg4,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Packaging Box",
            cardEvent : moudalOpen4,
            className : graphicDesign
        },
        {
            cardId : "5",
            cardImg : workImg5,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Modern Bag Design ",
            cardEvent : moudalOpen5,
            className : graphicDesign
        },
        {
            cardId : "6",
            cardImg : workImg6,
            cardTitle : "Travel Landing , UX/UI",
            cardSubTitle : "Chul urina",
            cardEvent : moudalOpen6,
            className : logo
        }
    ]
    
    return (
      <>
      {showMoudal1 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}
      {showMoudal2 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}
      {showMoudal3 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}
      {showMoudal4 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}
      {showMoudal5 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}
      {showMoudal6 && <PortfolioMoudal moudalHeader = {moudalHeader} closeHandle = {closeHandle}/>}

      <div className={`works-desc ${mode}`}>
        <div className='works-desc-header'>
            <h1 > Portfolio </h1>
            <div></div>
        </div>
        <div className='works-desc-group'>
            <NavLink onClick={allHandle} className="all">All</NavLink>
            <NavLink onClick={mockupHandle} className="all" id='mockupBtn'>Mockup</NavLink>
            <NavLink onClick={graphicDesignHandle} className="all" id="graphicDesignBtn">Graphic Design</NavLink>
            <NavLink onClick={logoHandle} className="all" id="logoBtn">logo</NavLink>
        </div>
        <div className='works-desc-items'>
            {card.map((e) => (
                <div onClick={e.cardEvent} className={e.className} id={`works-desc-items-${e.cardId}`}>
                    <img src={e.cardImg} alt="card" />
                    <div className='works-desc-items-info'>
                        <p>{e.cardTitle}</p>
                        <h3>{e.cardSubTitle}</h3>
                    </div>
                </div>
            ))}
        </div>
        <div className='works-desc-footer'>
            <p>© 2023 All Rights Reserved by <span>ib-themes.</span></p>
        </div>
    </div>
      </>
  )
}
