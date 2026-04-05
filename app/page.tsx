'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import LoadingScreen from '../components/LoadingScreen'
import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Skills from '../components/Skills'
import Contact from '../components/Contact'

export default function Home() {
    const [isLoading, setIsLoading] = useState(true)

    return (
        <>
            {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

            <div className={isLoading ? 'hidden' : ''}>
                <Navbar />

                <main>
                    <section id="hero">
                        <Hero />
                    </section>

                    <section id="about">
                        <About />
                    </section>

                    <section id="projects">
                        <Projects />
                    </section>

                    <section id="skills">
                        <Skills />
                    </section>

                    <section id="contact">
                        <Contact />
                    </section>
                </main>
            </div>
        </>
    )
}