"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  MessageSquare, 
  Send, 
  X, 
  Bot, 
  User, 
  Minimize2, 
  Maximize2,
  Scale,
  AlertTriangle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface CaseAssistantProps {
  className?: string
}

export function CaseAssistant({ className }: CaseAssistantProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [input, setInput] = useState("")
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ai/case-assistant" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight
    }
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    sendMessage({ text: input })
    setInput("")
  }

  // Extract text from message parts
  const getMessageText = (message: typeof messages[0]) => {
    return message.parts
      ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("") || ""
  }

  // Check for tool results in message parts
  const getToolResults = (message: typeof messages[0]) => {
    return message.parts?.filter((p) => p.type === "tool-invocation") || []
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 z-50",
          className
        )}
        aria-label="Open AI Case Assistant"
      >
        <MessageSquare className="h-6 w-6" aria-hidden="true" />
      </Button>
    )
  }

  return (
    <Card
      className={cn(
        "fixed bottom-6 right-6 z-50 shadow-2xl transition-all duration-300",
        isMinimized ? "w-80 h-16" : "w-96 h-[600px] max-h-[80vh]",
        className
      )}
    >
      {/* Header */}
      <CardHeader className="p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <CardTitle className="text-base">AI Case Assistant</CardTitle>
              {!isMinimized && (
                <CardDescription className="text-primary-foreground/70 text-xs">
                  Powered by QualifyAI
                </CardDescription>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
              aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
            >
              {isMinimized ? (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <>
          {/* Messages */}
          <ScrollArea className="flex-1 h-[calc(100%-180px)]" ref={scrollAreaRef}>
            <CardContent className="p-4 space-y-4">
              {/* Welcome message */}
              {messages.length === 0 && (
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-4 w-4 text-primary" aria-hidden="true" />
                    </div>
                    <div className="flex-1 bg-muted rounded-lg p-3">
                      <p className="text-sm leading-relaxed">
                        Hello! I&apos;m the LexOS++ AI Case Assistant. I&apos;m here to help you understand your legal situation and connect you with the right attorney.
                      </p>
                      <p className="text-sm leading-relaxed mt-2">
                        How can I assist you today? Please describe your legal matter, and I&apos;ll help guide you through our intake process.
                      </p>
                    </div>
                  </div>

                  {/* Quick action suggestions */}
                  <div className="pl-11 space-y-2">
                    <p className="text-xs text-muted-foreground">Quick topics:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "I was in an accident",
                        "I need help with divorce",
                        "Starting a business",
                        "Estate planning"
                      ].map((topic) => (
                        <Button
                          key={topic}
                          variant="outline"
                          size="sm"
                          className="text-xs h-8"
                          onClick={() => {
                            setInput(topic)
                          }}
                        >
                          {topic}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Chat messages */}
              {messages.map((message) => {
                const text = getMessageText(message)
                const toolResults = getToolResults(message)

                return (
                  <div key={message.id} className="space-y-2">
                    <div
                      className={cn(
                        "flex gap-3",
                        message.role === "user" ? "flex-row-reverse" : ""
                      )}
                    >
                      <div
                        className={cn(
                          "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
                          message.role === "user"
                            ? "bg-accent text-accent-foreground"
                            : "bg-primary/10"
                        )}
                      >
                        {message.role === "user" ? (
                          <User className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Bot className="h-4 w-4 text-primary" aria-hidden="true" />
                        )}
                      </div>
                      <div
                        className={cn(
                          "flex-1 rounded-lg p-3 max-w-[85%]",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground ml-auto"
                            : "bg-muted"
                        )}
                      >
                        {text && (
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">
                            {text}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Tool results (Lead Score Display) */}
                    {toolResults.map((toolPart, index) => {
                      if (toolPart.type !== "tool-invocation") return null
                      const tool = toolPart as { type: "tool-invocation"; toolName: string; state: string; output?: unknown }
                      
                      if (tool.toolName === "scoreLead" && tool.state === "output-available" && tool.output) {
                        const result = tool.output as { score: number; priority: string; recommendation: string; caseType: string }
                        return (
                          <Card key={index} className="ml-11 border-l-4 border-l-accent">
                            <CardContent className="p-3">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-xs font-semibold text-muted-foreground">Lead Score</span>
                                <Badge 
                                  variant={result.score >= 80 ? "destructive" : result.score >= 60 ? "default" : "secondary"}
                                >
                                  {result.score}/100 - {result.priority}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">{result.recommendation}</p>
                            </CardContent>
                          </Card>
                        )
                      }
                      
                      if (tool.toolName === "identifyCaseType" && tool.state === "output-available" && tool.output) {
                        const result = tool.output as { caseType: string; confidence: number }
                        return (
                          <div key={index} className="ml-11">
                            <Badge variant="outline" className="text-xs">
                              Case Type: {result.caseType} ({Math.round(result.confidence * 100)}% confidence)
                            </Badge>
                          </div>
                        )
                      }
                      
                      return null
                    })}
                  </div>
                )
              })}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary animate-pulse" aria-hidden="true" />
                  </div>
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex gap-1">
                      <span className="h-2 w-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-2 w-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-2 w-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </ScrollArea>

          {/* Disclaimer */}
          <div className="px-4 py-2 bg-muted/50 border-t">
            <p className="text-[10px] text-muted-foreground flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              This chat does not create an attorney-client relationship.
            </p>
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your legal matter..."
                disabled={isLoading}
                className="flex-1 min-h-[44px]"
                aria-label="Chat message input"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="min-h-[44px] min-w-[44px] bg-primary text-primary-foreground"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
          </div>
        </>
      )}
    </Card>
  )
}
