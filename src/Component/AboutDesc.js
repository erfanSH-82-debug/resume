import './AboutDesc.css'
import { useTheme } from '../Hooks/useTheme'
import ProfileDescSlider from "../Slider/ProfileDescSlider";
import camera from '../assets/icons8-camera-40.png.svg'
import bracket from '../assets/icons8-bracket-40.png.svg'
import apple from '../assets/icons8-apple.svg'
import lamp from '../assets/lightbulb_24dp_C594D8_FILL0_wght400_GRAD-25_opsz24.svg'

export default function AboutDesc() {
    
    const {mode} = useTheme()

    const card = [
        {
            cardId : "1",
            cardTitle : "Ui/Ux Design",
            cardImg : lamp,
            cardBody : "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam euismod tincidunt volutpat."
        },
        {
            cardId : "2",
            cardTitle : "App Development",
            cardImg : apple,
            cardBody : "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam euismod tincidunt volutpat."
        },
        {
            cardId : "3",
            cardTitle : "Photography",
            cardImg : camera,
            cardBody : "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam euismod tincidunt volutpat."
        },
        {
            cardId : "4",
            cardTitle : "Web Development",
            cardImg : bracket,
            cardBody : "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam euismod tincidunt volutpat."
        }
    ]

    return (
        <div className={`profile-desc ${mode}`}>
            <div className='profile-desc-header'>
                <h1 > About Me </h1>
                <div></div>
            </div>
            <p>I'm Creative Director and UI/UX Designer from Sydney, Australia, working in web development and print media. I enjoy turning complex problems into simple, beautiful and intuitive designs.</p>
            <br />
            <p>My aim is to bring across your message and identity in the most creative way. I created web design for many famous brand companies.</p>
            <div className='profile-desc-list'>
                <h2 className='profile-desc-list-title'>What I do!</h2>
                <br />
                {card.map((e) => (
                    <div className='profile-desc-list-item' id={`profile-desc-list-item-${e.cardId}`}>
                        <div className='profile-desc-list-item-img'>
                            <img src={e.cardImg} alt="card" />
                        </div>
                        <div className='profile-desc-list-item-info'>
                            <h3>{e.cardTitle}</h3>
                            <p>{e.cardBody}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className='profile-desc-client'>
                <h1>Client</h1>
                <ProfileDescSlider/>
            </div>
            <div className='profile-desc-footer'>
                <p>© 2023 All Rights Reserved by <span>ib-themes. </span></p>
            </div>
        </div>
    )
}
