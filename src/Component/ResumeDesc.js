import { NavLink } from 'react-router-dom'
import { useTheme } from '../Hooks/useTheme'
import tower from '../assets/icons8-big-ben-50.svg'
import tool from '../assets/icons8-tool-box.svg'
import './ResumeDesc.css'

export default function ResumeDesc() {
    const {mode} = useTheme()
    const card1 = [
        {
            cardId : "1",
            cardDate : "2021-2023",
            cardPlace : " - University,",
            cardTitle : "Ph.D in Horriblensess",
            cardSubTitle : "Los Angeles, CA"
        },
        {
            cardId : "2",
            cardDate : "2019 - Present",
            cardTitle : "Sr. Software Tester",
            cardSubTitle : "Google Inc."
        },
        {
            cardId : "3",
            cardDate : "2017-2021",
            cardPlace : " - Imperialize",
            cardTitle : "Computer Science",
            cardSubTitle : "Los Angeles, CA"
        }
    ]

    const card2 = [
        {
            cardId : "4",
            cardDate : "2015-2017",
            cardTitle : "Cr. Web Developer",
            cardSubTitle : "ib-themes ltd."
        },
        {
            cardId : "5",
            cardDate : "2015-2017",
            cardPlace : " - Web Graphy,",
            cardTitle : "Graphic Designer",
            cardSubTitle : "Los Angeles, CA"
        },
        {
            cardId : "6",
            cardDate : "2015-2017",
            cardTitle : "Jr. Web Developer",
            cardSubTitle : "Creative Gigs."
        }
    ]

    return (
        <div className={`resume-desc ${mode}`}>
            <div className='resume-desc-header'>
                <h1 > Resume </h1>
                <div></div>
            </div>
            <div className='resume-desc-information'>
                <div className='resume-desc-information-header'>
                    <div className='resume-desc-information-header-item' id='resume-desc-information-header-item-1'>
                        <img src={tower} alt="tower" />
                        <p>Working Skills</p>
                    </div>
                    <div className='resume-desc-information-header-item' id='resume-desc-information-header-item-2'>
                        <img src={tool} alt="tool" />
                        <p>Education</p>
                    </div>
                </div>
                {card1.map((e) => (
                    <div className='resume-desc-information-item' id={`resume-desc-information-item-${e.cardId}`}>
                        <p>{e.cardDate}</p>
                        <h3>{e.cardTitle}<span>{e.cardPlace}</span></h3>
                        <p>{e.cardSubTitle}</p>
                    </div>
                ))}
                <div className='resume-desc-information-header-res'>
                    <div className='resume-desc-information-header-item' id='resume-desc-information-header-item-3'>
                        <img src={tower} alt="tower" />
                        <p>Working Skills</p>
                    </div>
                    <div className='resume-desc-information-header-item' id='resume-desc-information-header-item-4'>
                        <img src={tool} alt="tool" />
                        <p>Education</p>
                    </div>
                </div>
                {card2.map((e) => (
                    <div className='resume-desc-information-item' id={`resume-desc-information-item-${e.cardId}`}>
                        <p>{e.cardDate}</p>
                        <h3>{e.cardTitle}<span>{e.cardPlace}</span></h3>
                        <p>{e.cardSubTitle}</p>
                    </div>
                ))}
            </div>
            <div className='resume-desc-information-desc'>
                <div className="resume-desc-information-desc-content">
                    <div className="resume-desc-information-desc-content-item" id="resume-desc-information-desc-content-item-1">
                        <p>Working Skills</p>
                    </div>
                    <div className="resume-desc-information-desc-content-item" id="resume-desc-information-desc-content-item-2">
                        <p>Knowledges</p>
                    </div>
                    <div className="resume-desc-information-desc-content-item" id="resume-desc-information-desc-content-item-3">
                        <div className="resume-desc-information-desc-content-item-3-item" id="resume-desc-information-desc-content-item-3-item-1">
                            <div className='resume-desc-information-desc-content-item-3-item-info'>
                                <p>Web Design</p>
                                <p>85%</p>
                            </div>
                            <div className='resume-desc-information-desc-content-item-3-item-progress'>
                                <div>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-desc-information-desc-content-item-3-item" id="resume-desc-information-desc-content-item-3-item-2">
                            <div className='resume-desc-information-desc-content-item-3-item-info'>
                                <p>Mobile App</p>
                                <p>55%</p>
                            </div>
                            <div className='resume-desc-information-desc-content-item-3-item-progress'>
                                <div>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-desc-information-desc-content-item-3-item" id="resume-desc-information-desc-content-item-3-item-3">
                            <div className='resume-desc-information-desc-content-item-3-item-info'>
                                <p>Illustrator</p>
                                <p>65%</p>
                            </div>
                            <div className='resume-desc-information-desc-content-item-3-item-progress'>
                                <div>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-desc-information-desc-content-item-3-item" id="resume-desc-information-desc-content-item-3-item-4">
                            <div className='resume-desc-information-desc-content-item-3-item-info'>
                                <p>Photoshop</p>
                                <p>72%</p>
                            </div>
                            <div className='resume-desc-information-desc-content-item-3-item-progress'>
                                <div>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="resume-desc-information-desc-content-item-res">
                        <p>Knowledges</p>
                    </div>
                    <div className="resume-desc-information-desc-content-item" id="resume-desc-information-desc-content-item-4">
                        <div className='resume-desc-information-desc-content-item-name'>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Digital Design</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Marketing</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Communication</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Social Media</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Time Management</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Flexibility</NavLink>
                            <NavLink className={"resume-desc-information-desc-content-item-name-link"}>Print</NavLink>
                        </div>
                    </div>
                </div>
            </div>
            <div className='resume-desc-footer'>
                <p>© 2023 All Rights Reserved by <span>ib-themes.</span></p>
            </div>
        </div>
    )
}
