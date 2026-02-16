"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BrainCircuit, Loader2, AlertTriangle, ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react"
import { academicRiskAnalysisAndAlerts, type AcademicRiskAnalysisOutput } from "@/ai/flows/academic-risk-analysis-and-alerts-flow"
import { MOCK_STUDENTS } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

export default function RiskAnalysisPage() {
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<AcademicRiskAnalysisOutput | null>(null)

  const runAnalysis = async () => {
    setLoading(true)
    try {
      // Prepare data for GenAI flow
      const studentsData = MOCK_STUDENTS.map(s => ({
        id: s.id,
        name: s.name,
        attendance: s.attendance,
        grades: s.grades
      }))

      const result = await academicRiskAnalysisAndAlerts({ studentsData })
      setResults(result)
    } catch (error) {
      console.error("Analysis failed", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-primary text-white p-8 rounded-3xl shadow-xl overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <BrainCircuit className="h-32 w-32" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-4xl font-headline font-bold mb-4">AI Academic Risk Guardian</h2>
          <p className="text-white/80 text-lg leading-relaxed mb-6">
            Our intelligent engine analyzes attendance patterns and academic trends to identify students 
            who may need early intervention or support.
          </p>
          <Button 
            onClick={runAnalysis} 
            disabled={loading}
            className="bg-secondary text-primary font-bold px-8 py-6 rounded-2xl hover:bg-secondary/90 transition-all text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                Analyzing Patterns...
              </>
            ) : (
              <>
                <BrainCircuit className="mr-3 h-6 w-6" />
                Run Smart Analysis
              </>
            )}
          </Button>
        </div>
      </div>

      {!results && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-dashed border-2 bg-transparent">
            <CardHeader>
              <ShieldCheck className="h-8 w-8 text-secondary mb-2" />
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Privacy Guaranteed</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">All data is processed securely and results are only visible to authorized personnel.</p>
            </CardContent>
          </Card>
          <Card className="border-dashed border-2 bg-transparent">
            <CardHeader>
              <CheckCircle2 className="h-8 w-8 text-secondary mb-2" />
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Pattern Detection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">AI looks for correlation between falling grades and irregular attendance habits.</p>
            </CardContent>
          </Card>
          <Card className="border-dashed border-2 bg-transparent">
            <CardHeader>
              <AlertTriangle className="h-8 w-8 text-secondary mb-2" />
              <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground">Proactive Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Identify potential issues weeks before they impact final semester results.</p>
            </CardContent>
          </Card>
        </div>
      )}

      {loading && (
        <div className="space-y-6 py-12">
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="relative h-20 w-20">
              <div className="absolute inset-0 bg-secondary/20 rounded-full animate-ping" />
              <BrainCircuit className="h-20 w-20 text-secondary relative z-10" />
            </div>
            <h3 className="text-2xl font-headline font-bold">Scanning Educational Dataset</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Our AI is currently correlating thousands of data points including attendance streaks and grade deviations.
            </p>
          </div>
          <div className="max-w-md mx-auto">
             <Progress value={66} className="h-2 bg-muted shadow-inner" />
          </div>
        </div>
      )}

      {results && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="flex items-center gap-4 border-l-4 border-secondary pl-6">
            <div>
              <h3 className="text-2xl font-headline font-bold text-primary">Analysis Summary</h3>
              <p className="text-muted-foreground">{results.summary}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {results.atRiskStudents.map((student) => (
              <Card key={student.studentId} className="border-none shadow-xl overflow-hidden group hover:scale-[1.01] transition-transform duration-300">
                <div className="h-2 w-full bg-destructive/10 group-hover:bg-destructive/20 transition-colors" />
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <Badge 
                      className={`
                        ${student.riskLevel === 'High' ? 'bg-destructive text-white' : 
                          student.riskLevel === 'Medium' ? 'bg-orange-500 text-white' : 'bg-green-500 text-white'}
                        px-4 py-1 rounded-full uppercase text-[10px] tracking-widest font-bold
                      `}
                    >
                      {student.riskLevel} Risk
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">{student.studentId}</span>
                  </div>
                  <CardTitle className="font-headline text-2xl mt-4 flex items-center gap-2">
                    {student.studentName}
                    <ChevronRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Primary Reasons</h4>
                    <p className="text-sm leading-relaxed text-primary/80 bg-muted/30 p-4 rounded-xl">
                      {student.riskReasons}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Suggested Interventions</h4>
                    <div className="flex flex-wrap gap-2">
                      {student.suggestedInterventions.map((action, i) => (
                        <div key={i} className="flex items-center gap-2 bg-secondary/10 text-primary text-xs px-3 py-2 rounded-lg font-medium border border-secondary/20">
                          <CheckCircle2 className="h-3 w-3 text-secondary" />
                          {action}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full bg-primary text-white group-hover:bg-primary/90">
                    Initiate Intervention Plan
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}