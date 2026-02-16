import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CalendarCheck, GraduationCap, AlertCircle, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { MOCK_ANNOUNCEMENTS } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Total Students", value: "1,284", icon: Users, trend: "+2.5%", trendUp: true, color: "text-blue-600" },
  { label: "Average Attendance", value: "94.2%", icon: CalendarCheck, trend: "-0.4%", trendUp: false, color: "text-green-600" },
  { label: "GPA Average", value: "3.2", icon: GraduationCap, trend: "+0.1", trendUp: true, color: "text-purple-600" },
  { label: "At Risk Students", value: "12", icon: AlertCircle, trend: "-2", trendUp: true, color: "text-red-600" },
]

export default function OverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-headline font-bold text-primary mb-2">Welcome Back, Henderson</h2>
        <p className="text-muted-foreground">Here is what is happening across your classes today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold font-headline">{stat.value}</div>
              <div className="flex items-center mt-1 text-xs font-medium">
                {stat.trendUp ? (
                  <span className="text-green-600 flex items-center">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    {stat.trend}
                  </span>
                ) : (
                  <span className="text-red-600 flex items-center">
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                    {stat.trend}
                  </span>
                )}
                <span className="text-muted-foreground ml-1">since last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline flex items-center justify-between">
              Recent Announcements
              <Badge variant="secondary" className="font-normal">View All</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {MOCK_ANNOUNCEMENTS.map((item) => (
              <div key={item.id} className="group p-4 rounded-xl border border-transparent hover:border-border hover:bg-muted/30 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-primary">{item.title}</h4>
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{item.content}</p>
                <div className="mt-3">
                  <Badge variant="outline" className="text-[10px] py-0">{item.category}</Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <button className="w-full text-left p-4 rounded-xl bg-primary text-white hover:opacity-90 transition-all flex items-center justify-between group">
              <span className="font-medium">Take Attendance</span>
              <CalendarCheck className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>
            <button className="w-full text-left p-4 rounded-xl bg-secondary text-primary hover:opacity-90 transition-all flex items-center justify-between group">
              <span className="font-medium">Record Grades</span>
              <GraduationCap className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>
            <button className="w-full text-left p-4 rounded-xl bg-white border border-border hover:bg-muted transition-all flex items-center justify-between group">
              <span className="font-medium">Send Message</span>
              <MessageSquare className="h-5 w-5 group-hover:scale-110 transition-transform" />
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}