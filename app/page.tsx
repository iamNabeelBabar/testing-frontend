"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Briefcase,
  GraduationCap,
  Send,
  Sparkles,
  Bot,
  User,
} from "lucide-react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import Image from "next/image"

export default function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)
  const [input, setInput] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)
  const sectionsRef = useRef<HTMLDivElement[]>([])

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    setIsVisible(true)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 opacity-20 scale-110 blur-sm md:blur-none"
          style={{
            backgroundImage: "url('/images/agentic-ai-cover-3-1.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div
          className={`container relative z-10 mx-auto px-4 text-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-chart-1 flex items-center justify-center border-4 border-background overflow-hidden shadow-2xl">
                <Image
                  src="/images/nabeel.png"
                  alt="Nabeel"
                  width={128}
                  height={128}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-background animate-pulse" />
            </div>
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-6 bg-gradient-to-r from-red-600 via-red-500 to-black bg-clip-text text-transparent uppercase tracking-tighter">
            Nabeel AI Agent
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto font-medium">
            The Next Evolution of Digital Presence
          </p>
          <div className="flex gap-4 justify-center mb-8">
            <Button asChild size="lg" className="gap-2 bg-red-600 hover:bg-red-700 text-white rounded-full px-8">
              <a href="#agent-chat">
                <Sparkles className="w-5 h-5" />
                Talk to Me
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent rounded-full px-8">
              <a href="#github">
                <Github className="w-5 h-5" />
                GitHub Stats
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section ref={addToRefs} className="py-20 border-y bg-black/5" id="agent-chat">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-red-600/20 overflow-hidden shadow-2xl bg-card/50 backdrop-blur-xl h-[600px] flex flex-col">
              <CardHeader className="bg-red-600/10 border-b border-red-600/20 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Bot className="w-6 h-6 text-red-600" />
                    Agentic Workspace
                  </CardTitle>
                  <CardDescription>Ask Nabeel's AI anything about his work</CardDescription>
                </div>
                <Badge variant="outline" className="animate-pulse bg-red-600/10 text-red-600 border-red-600">
                  Live Agent
                </Badge>
              </CardHeader>
              <CardContent ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground opacity-50 space-y-4">
                    <Bot className="w-16 h-16" />
                    <p>Initialize a conversation with the Nabeel AI Agent.</p>
                  </div>
                )}
                {messages.map((m) => (
                  <div key={m.id} className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        m.role === "user"
                          ? "bg-red-600 text-white rounded-tr-none"
                          : "bg-muted text-foreground rounded-tl-none border border-border"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full overflow-hidden border border-background/20 bg-background/50 flex items-center justify-center">
                          {m.role === "user" ? (
                            <User className="w-4 h-4" />
                          ) : (
                            <Image
                              src="/images/nabeel.png"
                              alt="Nabeel Agent"
                              width={24}
                              height={24}
                              className="object-cover"
                            />
                          )}
                        </div>
                        <span className="text-xs font-bold uppercase opacity-70">
                          {m.role === "user" ? "You" : "Nabeel Agent"}
                        </span>
                      </div>
                      <div className="text-sm leading-relaxed">
                        {m.parts.map((part, i) => (part.type === "text" ? part.text : null))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
              <div className="p-4 bg-muted/50 border-t border-border">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (!input.trim() || status !== "ready") return
                    sendMessage({ text: input })
                    setInput("")
                  }}
                  className="relative"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Inquire about technology, GitHub stats, or project details..."
                    className="w-full bg-background border-2 border-red-600/20 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:border-red-600 transition-colors"
                    disabled={status !== "ready"}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    className="absolute right-2 top-2 rounded-full w-10 h-10 bg-red-600 hover:bg-red-700"
                    disabled={status !== "ready"}
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* GitHub Stats Section */}
      <section ref={addToRefs} className="py-20 bg-muted/30" id="github">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">GitHub Activity</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* GitHub Stats Card */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Github className="w-5 h-5" />
                  GitHub Stats
                </CardTitle>
                <CardDescription>My coding activity and contributions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <img
                  src="https://github-readme-stats.vercel.app/api?username=iamNabeelBabar&show_icons=true&theme=dark&hide_border=true&bg_color=00000000&title_color=3b82f6&icon_color=3b82f6&text_color=e5e7eb"
                  alt="GitHub Stats"
                  className="w-full"
                />
                <img
                  src="https://github-readme-streak-stats.herokuapp.com/?user=iamNabeelBabar&theme=dark&hide_border=true&background=00000000&stroke=3b82f6&ring=3b82f6&fire=3b82f6&currStreakLabel=e5e7eb"
                  alt="GitHub Streak"
                  className="w-full"
                />
              </CardContent>
            </Card>

            {/* GitHub Contribution Graph */}
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  Contribution Graph
                </CardTitle>
                <CardDescription>Yearly contribution activity</CardDescription>
              </CardHeader>
              <CardContent>
                <img
                  src="https://github-readme-activity-graph.vercel.app/graph?username=iamNabeelBabar&theme=react-dark&hide_border=true&bg_color=00000000&color=3b82f6&line=3b82f6&point=e5e7eb"
                  alt="GitHub Contribution Graph"
                  className="w-full"
                />
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <img
                    src="https://github-readme-stats.vercel.app/api/top-langs/?username=iamNabeelBabar&layout=compact&theme=dark&hide_border=true&bg_color=00000000&title_color=3b82f6&text_color=e5e7eb"
                    alt="Top Languages"
                    className="w-full"
                  />
                  <div className="flex flex-col justify-center">
                    <Button asChild variant="outline" className="w-full gap-2 bg-transparent">
                      <a href="https://github.com/iamNabeelBabar" target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        View Profile
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills & Technologies Section */}
      <section ref={addToRefs} className="py-20" id="skills">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Skills & Technologies</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-chart-1" />
                  Frontend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                  <Badge variant="secondary">Tailwind CSS</Badge>
                  <Badge variant="secondary">JavaScript</Badge>
                  <Badge variant="secondary">HTML/CSS</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-chart-2" />
                  Backend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">Express</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                  <Badge variant="secondary">REST APIs</Badge>
                  <Badge variant="secondary">GraphQL</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-chart-3" />
                  Tools & Others
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Git</Badge>
                  <Badge variant="secondary">Docker</Badge>
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">Vercel</Badge>
                  <Badge variant="secondary">CI/CD</Badge>
                  <Badge variant="secondary">Agile</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section ref={addToRefs} className="py-20 bg-muted/30" id="projects">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <CardTitle>Project {i}</CardTitle>
                  <CardDescription>A brief description of this amazing project</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-md mb-4" />
                  <div className="flex gap-2 mb-4">
                    <Badge>React</Badge>
                    <Badge>TypeScript</Badge>
                    <Badge>Next.js</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                    <Button size="sm" className="gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={addToRefs} className="py-20" id="contact">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Get In Touch</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="gap-2">
              <a href="mailto:contact@nabeelbabar.com">
                <Mail className="w-5 h-5" />
                Email Me
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
              <a href="https://github.com/iamNabeelBabar" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 Nabeel Babar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
