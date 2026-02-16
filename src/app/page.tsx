import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, ArrowRight, ShieldCheck, Zap, Heart } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F1F4FA] flex flex-col font-body selection:bg-secondary selection:text-primary overflow-hidden">
      {/* Navbar */}
      <nav className="p-6 md:p-8 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary p-2 rounded-xl group-hover:rotate-6 transition-transform">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <span className="font-headline text-2xl font-bold text-primary tracking-tight">EduSense Hub</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-primary/70">
          <span className="hover:text-primary cursor-pointer transition-colors">Features</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Solutions</span>
          <span className="hover:text-primary cursor-pointer transition-colors">Pricing</span>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="rounded-full px-8 border-primary text-primary hover:bg-primary hover:text-white transition-all">
            Sign In
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-5xl mx-auto relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-3xl -z-10" />
        
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Badge variant="secondary" className="bg-secondary/20 text-primary border-none">New</Badge>
          <span className="text-xs font-medium text-primary/70">AI Risk Guardian is now live</span>
          <ArrowRight className="h-3 w-3 text-primary/40" />
        </div>

        <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary leading-[1.1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          Empowering Education <br /> with <span className="text-secondary underline decoration-primary/10 underline-offset-8">Intelligent</span> Insights.
        </h1>

        <p className="text-lg md:text-xl text-primary/60 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          EduSense Hub is a modern, unified dashboard designed for schools to manage attendance, 
          academic performance, and communications with AI-driven precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-400">
          <Link href="/dashboard">
            <Button className="bg-primary text-white rounded-2xl px-12 py-8 text-xl font-bold shadow-2xl hover:scale-105 transition-all group">
              Launch Dashboard
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button variant="ghost" className="rounded-2xl px-10 py-8 text-lg font-medium text-primary hover:bg-white/50">
            Book a Demo
          </Button>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full animate-in fade-in slide-in-from-bottom-20 duration-1000 delay-500">
          <div className="p-8 rounded-3xl bg-white/50 backdrop-blur-sm border border-white hover:bg-white transition-all text-left">
            <div className="h-12 w-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mb-3">Instant Attendance</h3>
            <p className="text-sm text-primary/50 leading-relaxed">Record daily class status in seconds with automatic reporting to parents.</p>
          </div>
          <div className="p-8 rounded-3xl bg-white/50 backdrop-blur-sm border border-white hover:bg-white transition-all text-left">
            <div className="h-12 w-12 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
              <Heart className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mb-3">Parent Portal</h3>
            <p className="text-sm text-primary/50 leading-relaxed">Direct messaging and real-time updates foster a collaborative educational environment.</p>
          </div>
          <div className="p-8 rounded-3xl bg-white/50 backdrop-blur-sm border border-white hover:bg-white transition-all text-left">
            <div className="h-12 w-12 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
              <ShieldCheck className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mb-3">Secure Grading</h3>
            <p className="text-sm text-primary/50 leading-relaxed">Encrypted academic records with version history and automated GPA calculation.</p>
          </div>
        </div>
      </main>

      <footer className="p-12 text-center text-primary/40 text-sm mt-auto">
        &copy; 2023 EduSense Hub. All rights reserved. Built for smarter schools.
      </footer>
    </div>
  )
}

function Badge({ children, variant, className }: any) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${className}`}>
      {children}
    </span>
  )
}