import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog'

const projects = [
    {
        id: 1,
        title: 'E-COMMERCE PLATFORM',
        description: 'Full-stack e-commerce solution with React and Node.js',
        tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        demo: '#'
    },
    {
        id: 2,
        title: 'TASK MANAGEMENT APP',
        description: 'Collaborative task management with real-time updates',
        tech: ['Next.js', 'Socket.io', 'PostgreSQL'],
        demo: '#'
    },
    {
        id: 3,
        title: 'AI CHATBOT',
        description: 'Intelligent chatbot using machine learning',
        tech: ['Python', 'TensorFlow', 'Flask'],
        demo: '#'
    }
]

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-primary mb-12 pixel-border inline-block p-4">
                    MISSIONS COMPLETED
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <Dialog key={project.id}>
                            <DialogTrigger asChild>
                                <div className="game-card cursor-pointer hover:scale-105 transition-transform">
                                    <h3 className="text-lg font-bold text-secondary mb-2">{project.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech) => (
                                            <span key={tech} className="text-xs bg-accent/20 text-accent px-2 py-1 pixel-border">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </DialogTrigger>
                            <DialogContent className="game-card max-w-md">
                                <DialogHeader>
                                    <DialogTitle className="text-primary">{project.title}</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                    <p className="text-foreground">{project.description}</p>
                                    <div>
                                        <h4 className="font-bold text-secondary mb-2">TECH STACK:</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {project.tech.map((tech) => (
                                                <span key={tech} className="text-xs bg-accent/20 text-accent px-2 py-1 pixel-border">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                    <a href={project.demo} className="game-button inline-block text-center">
                                        VIEW DEMO
                                    </a>
                                </div>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            </div>
        </section>
    )
}