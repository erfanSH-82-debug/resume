import React from 'react'
import { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader({ children }) {

    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false)
        }, 1000)

        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            {
                isLoading ? (
                    <div className="split-screen">
                        <div className="left-panel"></div>
                        <div className="right-panel"></div>
                    </div>
                ) : (
                    <>
                        {children}
                    </>
                )
            }
        </>
    )
}
