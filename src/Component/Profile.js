import './Profile.css'
import { useTheme } from '../Hooks/useTheme'
import profile from '../assets/parson-main-img.png'
import facebook from '../assets/icons8-facebook.svg'
import instagram from '../assets/icons8-instagram.svg'
import youtube from '../assets/icons8-youtube.svg'
import twitter from '../assets/icons8-twitter.svg'
import download from '../assets/download_20dp_000000_FILL0_wght400_GRAD0_opsz20.svg'
import phone from '../assets/phone_iphone_20dp_E93B81_FILL0_wght400_GRAD0_opsz20.svg'
import star from '../assets/star_24dp_6AB5B9_FILL1_wght400_GRAD-25_opsz24.svg'
import map from '../assets/location_on_24dp_FD7590_FILL1_wght400_GRAD-25_opsz24.svg'
import date from '../assets/calendar_month_24dp_C17CEB_FILL1_wght400_GRAD-25_opsz24.svg'

export default function Profile() {

    const {mode} = useTheme()

  return (
    <div className={`profile ${mode}`}>
        <div className='profile-image'>
            <img src={profile} alt="profile" />
        </div>
        <div className='profile-contact'>
            <h2>John Doe</h2>
            <h4>Ui/Ux Designer</h4>
            <div className='profile-contact-icon'>
                <img src={facebook} alt="facebook" />
                <img src={twitter} alt="twitter" />
                <img src={instagram} alt="instagram" />
                <img src={youtube} alt="youtube" />
            </div>
            <div className='profile-contact-information'>
                <div className='profile-contact-information-item'>
                    <div className='profile-contact-information-item-icon'>
                        <img src={phone} alt="phone" />
                    </div>
                    <div className='profile-contact-information-item-desc'>
                        <p>Phone</p>
                        <h5>+123 456 7890</h5>
                    </div>
                </div>
                <div className='profile-contact-information-item'>
                    <div className='profile-contact-information-item-icon'>
                        <img src={star} alt="star" />
                    </div>
                    <div className='profile-contact-information-item-desc'>
                        <p>Email</p>
                        <h5>example@mail.com</h5>
                    </div>
                </div>
                <div className='profile-contact-information-item'>
                    <div className='profile-contact-information-item-icon'>
                        <img src={map} alt="map" />
                    </div>
                    <div className='profile-contact-information-item-desc'>
                        <p>Location</p>
                        <h5>Hong kong china</h5>
                    </div>
                </div>
                <div className='profile-contact-information-item'>
                    <div className='profile-contact-information-item-icon'>
                        <img src={date} alt="date" />
                    </div>
                    <div className='profile-contact-information-item-desc'>
                        <p>Birthday</p>
                        <h5>May 27, 1990</h5>
                    </div>
                </div>
            </div>
            <button className='profile-contact-download'>
                <img src={download} alt="download" />
                Download CV
            </button>
        </div>
    </div>
  )
}

