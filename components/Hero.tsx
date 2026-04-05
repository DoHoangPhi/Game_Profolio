import { useState, useEffect } from 'react'

export default function Hero() {
    const [displayText, setDisplayText] = useState('')
    const fullText = 'FULL STACK DEVELOPER'

    useEffect(() => {
        let i = 0
        const timer = setInterval(() => {
            if (i < fullText.length) {
                setDisplayText(fullText.slice(0, i + 1))
                i++
            } else {
                clearInterval(timer)
            }
        }, 100)
        return () => clearInterval(timer)
    }, [])

    return (
        <section className="min-h-screen flex items-center justify-center bg-background crt relative">
            <div className="text-center space-y-8">
                <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4 pixel-border inline-block p-4">
                    PLAYER: JOHN DOE
                </h1>
                <div className="text-xl md:text-2xl text-accent h-8">
                    {displayText}<span className="animate-pulse">|</span>
                </div>
                <button className="game-button">
                    START GAME
                </button>
            </div>
        </section>
    )
}