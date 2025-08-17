import { useState } from 'react'
import { useTheme } from '../Hooks/useTheme'
import './ContactDesc.css'

export default function ContactDesc() {

    const [valid , setValid] = useState("contact-desc-valid-none")
    const [invalid , setInalid] = useState("contact-desc-invalid-none")
    const [span , setSpan] = useState("span-none")
    const [clickedLable1 , setClickedLable1] = useState("")
    const [clickedLable2 , setClickedLable2] = useState("")
    const [clickedLable3 , setClickedLable3] = useState("")
    const [name , setName] = useState("")
    const [email , setEmail] = useState("")
    const [message , setMessage] = useState("")
    const {mode} = useTheme()
    
    const handleChange1 = () =>{
        setClickedLable1("lable-clicked-1")
        setClickedLable2("")
        setClickedLable3("")
    }
    const handleChange2 = () =>{
        setClickedLable2("lable-clicked-2")
        setClickedLable1("")
        setClickedLable3("")
    }
    const handleChange3 = () =>{
        setClickedLable3("lable-clicked-3")
        setClickedLable2("")
        setClickedLable1("")
    }
    const submitHandle = (e) =>{
        if(name === "" && email === ""){
            setInalid("contact-desc-invalid")
            setValid('contact-desc-valid-none')
            setSpan('span')
        }else{
            setInalid("contact-desc-invalid-none")
            setValid('contact-desc-valid')
            setSpan('span-none')
        }
        e.preventDefault()
    }

    return (
        <div className={`contact-desc ${mode}`}>
            <div className='contact-desc-header'>
                <h1 > contact </h1>
                <div></div>
            </div>
            <form className='contact-desc-form' onSubmit={submitHandle}>
                <h2>
                    <span>I'm always open to discussing product </span>
                     design work or partnerships. 
                </h2>
                <div>
                    <label id={clickedLable1} htmlFor="nameInput">name *</label>
                    <input onClick={handleChange1} onChange={(e)=> setName(e.target.value)} type="text" name="name" id="nameInput" />
                    <span className={span}>Please fill out this field.</span>
                </div>
                <div>
                    <label id={clickedLable2} htmlFor="emailInput">Email *</label>
                    <input onClick={handleChange2} onChange={(e)=> setEmail(e.target.value)}  type="email" name="email" id="emailInput" />
                    <span className={span}>Please fill out this field.</span>
                </div>
                <div>
                    <label id={clickedLable3} htmlFor="messageInput">Message *</label>
                    <textarea onClick={handleChange3} onChange={(e)=> setMessage(e.target.value)}  name="message" id="messageInput" rows={1} cols={50}></textarea>
                </div>
                <button type='submit'>submit</button>
            </form>
            <div className={valid}>
                <p>Thank you for your message. It has been sent.</p>
            </div>
            <div className={invalid}>
                <p>One or more fields have an error. Please check and try again.</p>
            </div>
            <div className='contact-desc-footer'>
                <p>© 2023 All Rights Reserved by <span>ib-themes. </span></p>
            </div>
        </div>
    )
}
