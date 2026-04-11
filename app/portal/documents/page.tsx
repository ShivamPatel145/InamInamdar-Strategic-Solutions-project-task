"use client"

import { useState } from "react"
import Link from "next/link"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  ArrowLeft, 
  FileText, 
  Send, 
  Copy, 
  Download,
  RefreshCw,
  Sparkles,
  FileSignature,
  ScrollText,
  Scale,
  Handshake,
  ClipboardList
} from "lucide-react"

const DOCUMENT_TYPES = [
  {
    id: "demand_letter",
    name: "Demand Letter",
    description: "Professional demand letter for settlements",
    icon: FileSignature,
    placeholder: "Describe the case: Client name, incident details, injuries/damages, amount sought, and any relevant dates..."
  },
  {
    id: "client_intake",
    name: "Client Intake Form",
    description: "Comprehensive intake questionnaire",
    icon: ClipboardList,
    placeholder: "Specify the practice area and any specific questions you need included..."
  },
  {
    id: "retainer_agreement",
    name: "Retainer Agreement",
    description: "Attorney-client retainer contract",
    icon: ScrollText,
    placeholder: "Provide: Practice area, fee structure (hourly/contingency/flat), retainer amount, scope of work..."
  },
  {
    id: "motion_template",
    name: "Motion Template",
    description: "Court motion with proper formatting",
    icon: Scale,
    placeholder: "Describe: Court name, case number, parties, type of motion, key arguments..."
  },
  {
    id: "settlement_agreement",
    name: "Settlement Agreement",
    description: "Comprehensive settlement terms",
    icon: Handshake,
    placeholder: "Provide: Parties involved, settlement amount, payment terms, key provisions needed..."
  }
]

function getUIMessageText(parts: Array<{ type: string; text?: string }>): string {
  if (!parts || !Array.isArray(parts)) return ""
  return parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text" && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
}

export default function DocumentGeneratorPage() {
  const [documentType, setDocumentType] = useState<string>("demand_letter")
  const [userInput, setUserInput] = useState("")
  
  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ 
      api: "/api/ai/document-generator",
      body: { documentType }
    }),
  })
  
  const selectedType = DOCUMENT_TYPES.find(t => t.id === documentType)
  const isGenerating = status === "streaming" || status === "submitted"
  
  const handleGenerate = () => {
    if (!userInput.trim() || isGenerating) return
    sendMessage({ text: userInput })
  }
  
  const handleReset = () => {
    setMessages([])
    setUserInput("")
  }
  
  const handleCopy = async () => {
    const lastAssistant = messages.filter(m => m.role === "assistant").pop()
    if (lastAssistant?.parts) {
      const text = getUIMessageText(lastAssistant.parts)
      await navigator.clipboard.writeText(text)
    }
  }
  
  const handleDownload = () => {
    const lastAssistant = messages.filter(m => m.role === "assistant").pop()
    if (lastAssistant?.parts) {
      const text = getUIMessageText(lastAssistant.parts)
      const blob = new Blob([text], { type: "text/markdown" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${documentType}-${new Date().toISOString().split("T")[0]}.md`
      a.click()
      URL.revokeObjectURL(url)
    }
  }
  
  const lastAssistantMessage = messages.filter(m => m.role === "assistant").pop()
  const generatedContent = lastAssistantMessage?.parts 
    ? getUIMessageText(lastAssistantMessage.parts)
    : ""

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/portal" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Portal
              </Link>
            </Button>
            <div>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
                <Sparkles className="h-6 w-6 text-accent" />
                AI Document Generator
              </h1>
              <p className="text-sm text-muted-foreground">Generate legal documents with AI assistance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Document Type Selection & Input */}
          <div className="space-y-6 lg:col-span-1">
            {/* Document Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Document Type</CardTitle>
                <CardDescription>Select the type of document to generate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Select value={documentType} onValueChange={(value) => {
                  setDocumentType(value)
                  handleReset()
                }}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DOCUMENT_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        <span className="flex items-center gap-2">
                          <type.icon className="h-4 w-4" />
                          {type.name}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {selectedType && (
                  <p className="text-sm text-muted-foreground">{selectedType.description}</p>
                )}
              </CardContent>
            </Card>

            {/* Document Type Cards */}
            <div className="grid gap-3">
              {DOCUMENT_TYPES.map((type) => {
                const Icon = type.icon
                const isSelected = documentType === type.id
                return (
                  <button
                    key={type.id}
                    onClick={() => {
                      setDocumentType(type.id)
                      handleReset()
                    }}
                    className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                      isSelected 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div className={`rounded-lg p-2 ${isSelected ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">{type.name}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column - Input & Generated Document */}
          <div className="space-y-6 lg:col-span-2">
            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Case Details</CardTitle>
                <CardDescription>
                  Provide the information needed to generate your {selectedType?.name.toLowerCase()}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="case-details">Details</Label>
                  <Textarea
                    id="case-details"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={selectedType?.placeholder}
                    rows={6}
                    className="resize-none"
                  />
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    onClick={handleGenerate} 
                    disabled={!userInput.trim() || isGenerating}
                    className="flex-1"
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Generate Document
                      </>
                    )}
                  </Button>
                  
                  {messages.length > 0 && (
                    <Button variant="outline" onClick={handleReset}>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Reset
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Generated Document */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">Generated Document</CardTitle>
                    <CardDescription>
                      {generatedContent 
                        ? "Review and customize your generated document"
                        : "Your document will appear here"
                      }
                    </CardDescription>
                  </div>
                  
                  {generatedContent && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleCopy}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleDownload}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {generatedContent ? (
                  <div className="prose prose-sm dark:prose-invert max-w-none rounded-lg border border-border bg-muted/30 p-6">
                    <div className="whitespace-pre-wrap font-mono text-sm">
                      {generatedContent}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border py-12 text-center">
                    <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                    <h3 className="mb-2 text-lg font-medium">No document generated yet</h3>
                    <p className="text-sm text-muted-foreground">
                      Select a document type and provide case details to generate
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card className="bg-muted/30">
              <CardContent className="p-4">
                <h4 className="mb-2 font-medium">Tips for better documents:</h4>
                <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                  <li>Include all relevant dates and deadlines</li>
                  <li>Provide specific amounts and figures when applicable</li>
                  <li>Mention any special circumstances or considerations</li>
                  <li>Always review and customize the generated document before use</li>
                  <li>Consult with a licensed attorney for final approval</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
