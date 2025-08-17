import ContactDesc from '../Component/ContactDesc'
import Profile from '../Component/Profile'
import Menu from '../Component/Menu'
import './Contact.css'
import '../index.css'
import Loader from '../Component/Loader'

export default function Contact() {
  return (
    <Loader>
      <section className="contact main-content">
        <div className='contact-content'>
          <Profile />
          <ContactDesc />
          <Menu />
        </div>
      </section>
    </Loader>
  )
}
