import { NavLink } from 'react-router-dom'
import about from '../assets/id_card_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import resume from '../assets/description_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import works from '../assets/home_repair_service_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import blog from '../assets/contextual_token_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import contact from '../assets/contact_page_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import './Menu.css'
import { useTheme } from '../Hooks/useTheme'

export default function Menu() {

  const {mode} = useTheme()

  return (
    <div className={`menu ${mode}`}>
      <NavLink className={"menu-link"} to={"/about"}>
        <img src={about} alt="about" />
        <span>About</span>
      </NavLink>
      <NavLink className={"menu-link"} to={"/resume"}>
        <img src={resume} alt="resume" />
        <span>Resume</span>
      </NavLink>
      <NavLink className={"menu-link"} to={"/works"}>
        <img src={works} alt="works" />
        <span>Works</span>
      </NavLink>
      <NavLink className={"menu-link"} to={"/blog"}>
        <img src={blog} alt="blog" />
        <span>Blog</span>
      </NavLink>
      <NavLink className={"menu-link"} to={"/contact"}>
        <img src={contact} alt="contact" />
        <span>Contact</span>
      </NavLink>
    </div>
  )
}
