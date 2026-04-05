import { useState, useEffect } from 'react'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0)
    const [loadingText, setLoadingText] = useState('INITIALIZING SYSTEMS...')

    const loadingTexts = [
        'INITIALIZING SYSTEMS...',
        'LOADING GAME ASSETS...',
        'CONNECTING TO SERVER...',
        'CALIBRATING DISPLAY...',
        'READY TO PLAY!'
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                const newProgress = prev + Math.random() * 15
                if (newProgress >= 100) {
                    setTimeout(onComplete, 500)
                    return 100
                }

                // Update loading text based on progress
                const textIndex = Math.floor((newProgress / 100) * loadingTexts.length)
                setLoadingText(loadingTexts[Math.min(textIndex, loadingTexts.length - 1)])

                return newProgress
            })
        }, 200)

        return () => clearInterval(interval)
    }, [onComplete])

    return (
        <div className="fixed inset-0 bg-background flex items-center justify-center z-50 crt">
            <div className="text-center space-y-8">
                <h1 className="text-4xl font-bold text-primary pixel-border p-4">
                    LOADING GAME...
                </h1>

                <div className="w-80 mx-auto">
                    <div className="game-progress mb-4">
                        <div
                            className="game-progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-accent text-sm">{Math.round(progress)}%</p>
                </div>

                <p className="text-secondary text-lg animate-pulse">
                    {loadingText}
                </p>
            </div>
        </div>
    )
}