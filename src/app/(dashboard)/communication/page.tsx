"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Send, PlusCircle, Megaphone, MessageCircle, MoreVertical } from "lucide-react"
import { MOCK_CHATS, MOCK_ANNOUNCEMENTS } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"

export default function CommunicationPage() {
  const [activeChat, setActiveChat] = useState(MOCK_CHATS[0])
  const [message, setMessage] = useState("")

  const sendMessage = () => {
    if (!message) return
    setMessage("")
    // Real messaging logic would go here
  }

  return (
    <div className="h-[calc(100vh-10rem)] flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Communication Hub</h2>
          <p className="text-muted-foreground">Stay connected with parents, teachers, and students.</p>
        </div>
        <Button className="bg-primary text-white">
          <PlusCircle className="mr-2 h-4 w-4" /> New Announcement
        </Button>
      </div>

      <Tabs defaultValue="messages" className="flex-1 flex flex-col overflow-hidden">
        <TabsList className="bg-white border w-fit p-1 mb-6 rounded-xl self-center md:self-start">
          <TabsTrigger value="messages" className="rounded-lg px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
            <MessageCircle className="h-4 w-4 mr-2" /> Messages
          </TabsTrigger>
          <TabsTrigger value="announcements" className="rounded-lg px-6 data-[state=active]:bg-primary data-[state=active]:text-white">
            <Megaphone className="h-4 w-4 mr-2" /> Announcements
          </TabsTrigger>
        </TabsList>

        <TabsContent value="messages" className="flex-1 overflow-hidden mt-0">
          <div className="grid grid-cols-1 md:grid-cols-4 h-full gap-6">
            <Card className="border-none shadow-sm h-full flex flex-col">
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search chats..." className="pl-10 h-10 border-none bg-muted/50 rounded-lg" />
                </div>
              </div>
              <ScrollArea className="flex-1">
                {MOCK_CHATS.map((chat) => (
                  <div 
                    key={chat.id} 
                    onClick={() => setActiveChat(chat)}
                    className={`p-4 flex items-center gap-3 cursor-pointer transition-colors border-l-4 ${
                      activeChat.id === chat.id ? 'bg-muted/50 border-primary' : 'hover:bg-muted/30 border-transparent'
                    }`}
                  >
                    <Avatar className="h-10 w-10 border">
                      <AvatarImage src={`https://picsum.photos/seed/${chat.id}/100/100`} />
                      <AvatarFallback>{chat.user[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 overflow-hidden">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold truncate">{chat.user}</p>
                        <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unread > 0 && (
                      <Badge className="rounded-full h-5 w-5 flex items-center justify-center p-0 bg-secondary text-primary">
                        {chat.unread}
                      </Badge>
                    )}
                  </div>
                ))}
              </ScrollArea>
            </Card>

            <Card className="md:col-span-3 border-none shadow-sm flex flex-col h-full overflow-hidden">
              <div className="p-4 border-b flex items-center justify-between bg-white z-10">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border">
                    <AvatarImage src={`https://picsum.photos/seed/${activeChat.id}/100/100`} />
                    <AvatarFallback>{activeChat.user[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-bold text-sm">{activeChat.user}</h4>
                    <p className="text-xs text-green-500 flex items-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1.5" />
                      Online
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5 text-muted-foreground" />
                </Button>
              </div>

              <ScrollArea className="flex-1 p-6 space-y-4 bg-muted/20">
                <div className="flex justify-start mb-4">
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[70%] border">
                    <p className="text-sm">{activeChat.lastMessage}</p>
                    <span className="text-[10px] text-muted-foreground mt-2 block">10:45 AM</span>
                  </div>
                </div>
                <div className="flex justify-end mb-4">
                  <div className="bg-primary text-white p-4 rounded-2xl rounded-tr-none shadow-sm max-w-[70%]">
                    <p className="text-sm">I've sent the syllabus updates to all parents. Let me know if you need anything else.</p>
                    <span className="text-[10px] text-white/60 mt-2 block">11:02 AM</span>
                  </div>
                </div>
              </ScrollArea>

              <div className="p-4 border-t bg-white">
                <form 
                  onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
                  className="flex items-center gap-3"
                >
                  <Input 
                    placeholder="Type your message..." 
                    className="flex-1 h-12 border-none bg-muted/50 rounded-xl px-6 focus-visible:ring-1 focus-visible:ring-primary/20"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button type="submit" size="icon" className="h-12 w-12 rounded-xl bg-primary text-white shadow-lg">
                    <Send className="h-5 w-5" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="announcements" className="flex-1 mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_ANNOUNCEMENTS.map((item) => (
              <Card key={item.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-secondary/20 text-primary border-none">
                      {item.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{item.date}</span>
                  </div>
                  <CardTitle className="font-headline text-lg text-primary">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.content}
                  </p>
                  <Button variant="link" className="p-0 h-auto mt-4 text-primary font-bold">
                    Read more →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}