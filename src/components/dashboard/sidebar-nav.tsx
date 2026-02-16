"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CreditCard, 
  MessageSquare, 
  AlertTriangle,
  LogOut,
  Settings,
  CalendarCheck
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: CalendarCheck, label: "Attendance", href: "/attendance" },
  { icon: GraduationCap, label: "Grades", href: "/grades" },
  { icon: CreditCard, label: "Fees", href: "/fees" },
  { icon: MessageSquare, label: "Communication", href: "/communication" },
  { icon: AlertTriangle, label: "Risk Analysis", href: "/risk-analysis" },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <div className="flex flex-col h-full bg-sidebar text-sidebar-foreground w-64 border-r border-sidebar-border shadow-2xl">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
            <GraduationCap className="h-6 w-6 text-secondary" />
          </div>
          <h1 className="font-headline text-xl font-bold tracking-tight">EduSense</h1>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.href} href={item.href}>
              <span className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg" 
                  : "hover:bg-sidebar-accent text-sidebar-foreground/80 hover:text-sidebar-foreground"
              )}>
                <item.icon className={cn(
                  "h-5 w-5",
                  isActive ? "text-sidebar-primary-foreground" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground"
                )} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-secondary rounded-r-full" />
                )}
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-sidebar-border">
        <div className="flex items-center gap-3 mb-6 p-2 rounded-lg bg-white/5">
          <div className="h-10 w-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold border border-secondary/20">
            JD
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-semibold truncate">John Doe</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">Teacher • Math</p>
          </div>
        </div>
        
        <div className="space-y-1">
          <Button variant="ghost" className="w-full justify-start text-sidebar-foreground/70 hover:text-white hover:bg-white/10">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start text-sidebar-foreground/70 hover:text-white hover:bg-white/10">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}