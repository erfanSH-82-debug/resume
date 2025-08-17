import Menu from '../Component/Menu'
import Profile from '../Component/Profile'
import AboutDesc from '../Component/AboutDesc'
import './About.css'
import '../index.css'
import Loader from '../Component/Loader'

export default function About() {
  return (
    <Loader>
      <section className="about main-content">
        <div className='about-content'>
          <Profile />
          <AboutDesc />
          <Menu />
        </div>
      </section>
    </Loader>
  )
}
