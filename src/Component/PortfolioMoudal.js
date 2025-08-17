import { NavLink } from 'react-router-dom'
import bracket from '../assets/icons8-bracket-20.svg'
import link from '../assets/icons8-link.svg'
import person from '../assets/icons8-person-20.svg'
import close from '../assets/icons8-close.svg'
import image from '../assets/portfolio-modal-img-1.jpg'
import description from '../assets/description_24dp_000000_FILL0_wght400_GRAD0_opsz24.svg'
import './PortfolioMoudal.css'
import { useTheme } from '../Hooks/useTheme'

export default function PortfolioMoudal(props) {

  const {mode} = useTheme()

  return (
    <section onClick={props.closeHandle} className={`moudal ${mode}`}>
      <img onClick={props.closeHandle} src={close} alt="close" className='close-btn' />
      <div className="moudal-content">
        <div className='moudal-content-header'>
          <h2>{props.moudalHeader}</h2>
        </div>
        <div className='moudal-content-info'>
          <p>
            <img src={description} alt="description" />
            Project : Website
          </p>
          <p>
            <img src={person} alt="person" />
            Client : Envato
          </p>
          <p>
            <img src={bracket} alt="bracket" style={{ color: "black" }} />
            Langages : Photoshop, Figma
          </p>
          <p>
            <img src={link} alt="link" />
            Preview : <NavLink>https://www.envato.com</NavLink>
          </p>
        </div>
        <div className='moudal-content-desc'>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, enim corporis omnis doloremque soluta inventore dolorum conseqr quo obcaecati rerum sit non. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, enim corporis omnis doloremque soluta inventore dolorum consequuntur quo obcaecati rerum sit non.</p>
          <br />
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, enim corporis omnis doloremque soluta inventore dolorum consetur quo obcaecati rerum sit non. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, enim corporis omnis doloremque soluta inventore dolorum consequuntur.</p>
        </div>
        <div className='moudal-content-image'>
          <img src={image} alt="footer" />
        </div>
      </div>
    </section>
  )
}
