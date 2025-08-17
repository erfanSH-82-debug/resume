import { NavLink } from 'react-router-dom'
import about from '../assets/id_card_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import resume from '../assets/description_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import works from '../assets/home_repair_service_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import blog from '../assets/contextual_token_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import contact from '../assets/contact_page_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import './ResNavBar.css'
import { useTheme } from '../Hooks/useTheme'

export default function ResNavBar(props) {

    const {mode} = useTheme()

  return (
    <nav className={props.resNav}>
        <div className={`res-nav-bar-content ${mode}`}>
            <NavLink className={'res-nav-bar-content-icon'} id='res-nav-bar-content-about' to={"/about"}>
                <img src={about} alt="ID card" />
                About
            </NavLink>
            <NavLink className={'res-nav-bar-content-icon'} id='res-nav-bar-content-resume' to={"/resume"}>
                <img src={resume} alt="resume" />
                Resume
            </NavLink>
            <NavLink className={'res-nav-bar-content-icon'} id='res-nav-bar-content-works' to={"/works"}>
                <img src={works} alt="works" />
                Works
            </NavLink>
            <NavLink className={'res-nav-bar-content-icon'} id='res-nav-bar-content-blog' to={"/blog"}>
                <img src={blog} alt="blog" />
                Blog
            </NavLink>
            <NavLink className={'res-nav-bar-content-icon'} id='res-nav-bar-content-contact' to={"/contact"}>
            <img src={contact} alt="contact" />
            Contact
            </NavLink>
        </div>
    </nav>
  )
}
