import { useState } from 'react'

export default function Navbar() {
    const [activeSection, setActiveSection] = useState('hero')

    const menuItems = [
        { id: 'hero', label: 'START' },
        { id: 'about', label: 'STATS' },
        { id: 'projects', label: 'MISSIONS' },
        { id: 'skills', label: 'SKILLS' },
        { id: 'contact', label: 'CONTACT' }
    ]

    const scrollToSection = (sectionId: string) => {
        setActiveSection(sectionId)
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur pixel-border m-4">
            <div className="container mx-auto px-4">
                <div className="flex justify-center space-x-8 py-4">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`px-4 py-2 font-bold transition-colors ${activeSection === item.id
                                    ? 'text-primary bg-primary/20'
                                    : 'text-foreground hover:text-primary'
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    )
}