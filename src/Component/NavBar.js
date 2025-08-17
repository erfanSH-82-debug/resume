import './NavBar.css'
import logo from '../assets/logo-2.png'
import theme from '../assets/brightness_6_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import { useState } from 'react'
import ResNavBar from './ResNavBar'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../Hooks/useTheme'

export default function NavBar() {

  const [hamburgerShow , setHamburgerShow] = useState(false)
  const [resNav , setResNav] = useState("res-nav-bar-hide")
  const [hamburger , setHamburger] = useState("hamburger-line")
  const [hamburger1 , setHamburger1] = useState("")
  const [hamburger2 , setHamburger2] = useState("")
  const [hamburger3 , setHamburger3] = useState("")

  const helloWorld = () =>{
    if(hamburgerShow){
      setHamburger1("hamburger-line-1")
      setHamburger2("hamburger-line-2")
      setHamburger3("hamburger-line-3")
      setResNav("res-nav-bar-show")
      setHamburger("")
    }
    else{
      setHamburger1("")
      setHamburger2("")
      setHamburger3("")
      setHamburger("hamburger-line")
      setResNav("res-nav-bar-hide")
    }

    setHamburgerShow(!hamburgerShow)
  }

  const {mode , changeMode} = useTheme()

  const toggleMode = () =>{
    changeMode(mode === "dark" ? "light" : "dark")
  }

  return (
    <nav className='nav-bar'>
      <div className={`nav-bar-content`}>
        <div className='nav-bar-content-logo'>
          <NavLink to={"/about"}>
            <img src={logo}  alt='logo'/>
          </NavLink>
        </div>
        <div className='nav-bar-content-theme'>
          <img onClick={toggleMode} src={theme} alt='theme icon'/>
          <div className='hamburger' onClick={helloWorld}>
            <div className={hamburger} id={hamburger1} ></div>
            <div className={hamburger} id={hamburger2} ></div>
            <div className={hamburger} id={hamburger3} ></div>
          </div>
        </div>
      </div>
      <ResNavBar resNav={resNav}/>
    </nav>
  )
}
