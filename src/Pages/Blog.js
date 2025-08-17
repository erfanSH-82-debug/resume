import Menu from '../Component/Menu'
import Profile from '../Component/Profile'
import BlogDesc from '../Component/BlogDesc'
import './Blog.css'
import '../index.css'
import Loader from '../Component/Loader'

export default function Blog() {
  return (
    <Loader>
      <section className="blog main-content">
        <div className='blog-content'>
          <Profile />
          <BlogDesc />
          <Menu />
        </div>
      </section>
    </Loader>
  )
}
