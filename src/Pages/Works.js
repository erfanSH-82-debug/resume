import Loader from '../Component/Loader'
import Menu from '../Component/Menu'
import Profile from '../Component/Profile'
import WorksDesc from '../Component/WorksDesc'
import './Works.css'
import '../index.css'
export default function Works() {
  return (
    <Loader>
      <section className="works main-content">
        <div className="works-content">
          <Profile />
          <WorksDesc />
          <Menu />
        </div>
      </section>
    </Loader>
  )
}
