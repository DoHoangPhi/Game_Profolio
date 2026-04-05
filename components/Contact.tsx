import { useState } from 'react'

export default function Contact() {
    const [command, setCommand] = useState('')
    const [output, setOutput] = useState([
        'Welcome to the contact terminal...',
        'Type "help" for available commands.',
        ''
    ])

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault()
        const newOutput = [...output, `> ${command}`]

        switch (command.toLowerCase()) {
            case 'help':
                newOutput.push(
                    'Available commands:',
                    '  email - Show email address',
                    '  linkedin - Show LinkedIn profile',
                    '  github - Show GitHub profile',
                    '  clear - Clear terminal',
                    ''
                )
                break
            case 'email':
                newOutput.push('john.doe@example.com', '')
                break
            case 'linkedin':
                newOutput.push('linkedin.com/in/johndoe', '')
                break
            case 'github':
                newOutput.push('github.com/johndoe', '')
                break
            case 'clear':
                setOutput(['Welcome to the contact terminal...', 'Type "help" for available commands.', ''])
                setCommand('')
                return
            default:
                newOutput.push(`Command not found: ${command}`, '')
        }

        setOutput(newOutput)
        setCommand('')
    }

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-primary mb-12 pixel-border inline-block p-4">
                    CONTACT TERMINAL
                </h2>

                <div className="max-w-4xl mx-auto game-card p-6 font-mono text-sm">
                    <div className="bg-black/50 p-4 rounded min-h-[400px]">
                        {output.map((line, i) => (
                            <div key={i} className="text-green-400">
                                {line}
                            </div>
                        ))}
                        <form onSubmit={handleCommand} className="flex">
                            <span className="text-green-400 mr-2">&gt;</span>
                            <input
                                type="text"
                                value={command}
                                onChange={(e) => setCommand(e.target.value)}
                                className="flex-1 bg-transparent text-green-400 outline-none"
                                autoFocus
                            />
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}