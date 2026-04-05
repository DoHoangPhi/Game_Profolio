import { Progress } from './ui/progress'

export default function About() {
    return (
        <section className="py-20 bg-muted/20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-primary mb-12 pixel-border inline-block p-4">
                    CHARACTER STATS
                </h2>

                <div className="max-w-4xl mx-auto game-card">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-2">NAME:</h3>
                                <p className="text-foreground">John Doe</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-2">ROLE:</h3>
                                <p className="text-foreground">Full Stack Developer</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-secondary mb-2">DESCRIPTION:</h3>
                                <p className="text-foreground text-sm">
                                    Passionate developer with expertise in modern web technologies.
                                    Loves creating interactive experiences and solving complex problems.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-secondary mb-4">SKILLS:</h3>

                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm">JavaScript</span>
                                    <span className="text-sm">95%</span>
                                </div>
                                <Progress value={95} className="game-progress" />
                            </div>

                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm">React</span>
                                    <span className="text-sm">90%</span>
                                </div>
                                <Progress value={90} className="game-progress" />
                            </div>

                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm">Node.js</span>
                                    <span className="text-sm">85%</span>
                                </div>
                                <Progress value={85} className="game-progress" />
                            </div>

                            <div>
                                <div className="flex justify-between mb-1">
                                    <span className="text-sm">Python</span>
                                    <span className="text-sm">80%</span>
                                </div>
                                <Progress value={80} className="game-progress" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}