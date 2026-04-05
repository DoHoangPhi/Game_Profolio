const skills = [
    { name: 'JavaScript', level: 'Expert', icon: '⚡' },
    { name: 'React', level: 'Expert', icon: '⚛️' },
    { name: 'Node.js', level: 'Advanced', icon: '🟢' },
    { name: 'Python', level: 'Advanced', icon: '🐍' },
    { name: 'TypeScript', level: 'Intermediate', icon: '🔷' },
    { name: 'MongoDB', level: 'Advanced', icon: '🍃' },
    { name: 'PostgreSQL', level: 'Intermediate', icon: '🐘' },
    { name: 'AWS', level: 'Intermediate', icon: '☁️' },
]

export default function Skills() {
    return (
        <section className="py-20 bg-muted/20">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-primary mb-12 pixel-border inline-block p-4">
                    SKILL TREE
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {skills.map((skill) => (
                        <div key={skill.name} className="game-card text-center hover:scale-105 transition-transform">
                            <div className="text-3xl mb-2">{skill.icon}</div>
                            <h3 className="font-bold text-secondary mb-1">{skill.name}</h3>
                            <p className="text-sm text-accent">{skill.level}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}