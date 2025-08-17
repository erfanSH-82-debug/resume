import { useTheme } from '../Hooks/useTheme'
import close from '../assets/icons8-close.svg'
import tick from '../assets/icons8-tick.svg'
import image1 from '../assets/blog-details-img-1.png'
import './BlogsMoudal.css'

export default function BlogsMoudal(props) {

    const {mode} = useTheme()

  return (
    <section className={`blog-moudal ${mode}`}>
      <img onClick={props.closeHandle} src={close} alt="close" className='close-btn' />
      <div className='blog-moudal-content'>
        <div className="blog-moudal-content-header-img">
            <img src={props.img} alt="moudal" />
        </div>
        <div className="blog-moudal-content-header">
            <p>{props.moudalHeader}</p>
            <h2>{props.moudalSubTitle}</h2>
        </div>
        <div className="blog-moudal-content-body">
            <p>Aliquam hendrerit sollicitudin purus, quis rutrum mi accumsan nec. Quisque bibendum orci ac nibh facilisis, at malesuada orci congue. Nullam tempus sollicitudin cursus. Ut et adipiscing erat. Curabitur this is a text link libero tempus congue.</p>
            <br />
            <p>Duis mattis laoreet neque, et ornare neque sollicitudin at. Proin sagittis dolor sed mi elementum pretium. Donec et justo ante. Vivamus egestas sodales est, eu rhoncus urna semper eu. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Integer tristique elit lobortis purus bibendum, quis dictum metus mattis. Phasellus posuere felis sed eros porttitor mattis. Curabitur massa magna, tempor in blandit id, porta in ligula. Aliquam laoreet nisl massa, at interdum mauris sollicitudin et.</p>
        </div>
        <div className='blog-moudal-content-desc'>
            <p>rerum sit non. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro sapiente molestias, magni quasi sed, sit amet consectetur adipisicing elit. Fuga consequatur delectus porro </p>
            <span>Designer - Luis Pickford</span>
        </div>
        <div className='blog-moudal-content-learn'>
            <div>
                <h2>What you'll learn</h2>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Become a UI/UX designer.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>You will be able to start earning money skills.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Build a UI project from beginning to end.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Work with colors & fonts.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>You will create your own UI Kit.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Build & test a complete mobile app.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Learn to design mobile apps & websites.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Design 3 different logos.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Create low-fidelity wireframe.</p>
            </div>
            <div>
                <img src={tick} alt="tick" />
                <p>Downloadable exercise files.</p>
            </div>
        </div>
        <div className='blog-moudal-content-detail'>
            <img src={image1} alt="detail" />
        </div>
        <div className='blog-moudal-content-requirements'>
            <h2>Requirements</h2>
            <p>We do not require any previous experience or pre-defined skills to take this course. A great orientation would be enough to master UI/UX design.</p>
            <p>A computer with a good internet connection.</p>
            <p>Adobe Photoshop (OPTIONAL)</p>
        </div>
        <div className='blog-moudal-content-comment'>
            <h2>Leave a Reply </h2>
            <p>All fields marked with an asterisk (*) are required </p>
            <form action="">
                <input type="text" id="name" placeholder='Your Name *'/>
                <input type="email" id='email' placeholder='Your Email *' />
                <input type="text" id='Website' placeholder='Your Website' />
                <input type="text" id="message" placeholder='Your Comment'/>
                <button type='submit'>Submit Comment</button>
            </form>
        </div>
      </div>
    </section>
  )
}
