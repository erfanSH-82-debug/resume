import Loader from '../Component/Loader'
import Menu from '../Component/Menu'
import Profile from '../Component/Profile'
import ResumeDesc from '../Component/ResumeDesc'
import './Resume.css'
import '../index.css'

export default function Resume() {
  return (
    <Loader>
      <section className="resume main-content">
        <div className="resume-content">
          <Profile />
          <ResumeDesc />
          <Menu />
        </div>
      </section>
    </Loader>
  )
}
