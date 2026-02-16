"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MOCK_STUDENTS } from "@/lib/mock-data"
import { toast } from "@/hooks/use-toast"
import { Plus, Save, History } from "lucide-react"

export default function GradesPage() {
  const [marks, setMarks] = useState<Record<string, number>>(
    Object.fromEntries(MOCK_STUDENTS.map(s => [s.id, s.grades[0]?.grade || 0]))
  )

  const handleSave = () => {
    toast({
      title: "Grades Updated",
      description: "Student marks have been updated successfully.",
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Academic Performance</h2>
          <p className="text-muted-foreground">Manage and edit student marks for current semester.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <History className="mr-2 h-4 w-4" /> History
          </Button>
          <Button onClick={handleSave} className="bg-primary text-white">
            <Save className="mr-2 h-4 w-4" /> Save All
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-muted-foreground uppercase mb-1 block">Subject</label>
          <Select defaultValue="math">
            <SelectTrigger className="border-none bg-muted/30">
              <SelectValue placeholder="Subject" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="math">Mathematics</SelectItem>
              <SelectItem value="science">Science</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="text-xs font-semibold text-muted-foreground uppercase mb-1 block">Assessment Type</label>
          <Select defaultValue="final">
            <SelectTrigger className="border-none bg-muted/30">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="midterm">Midterm Exam</SelectItem>
              <SelectItem value="final">Final Exam</SelectItem>
              <SelectItem value="quiz">Weekly Quiz</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-semibold py-4">Student ID</TableHead>
                <TableHead className="font-semibold py-4">Full Name</TableHead>
                <TableHead className="font-semibold py-4">Previous Grade</TableHead>
                <TableHead className="font-semibold py-4 w-32">New Grade</TableHead>
                <TableHead className="text-right font-semibold py-4">Remarks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STUDENTS.map((student) => (
                <TableRow key={student.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-mono text-xs">{student.id}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>
                    <span className="text-muted-foreground">{student.grades[0]?.grade || 'N/A'}%</span>
                  </TableCell>
                  <TableCell>
                    <div className="relative">
                      <Input 
                        type="number" 
                        value={marks[student.id]} 
                        onChange={(e) => setMarks({...marks, [student.id]: parseInt(e.target.value)})}
                        className="h-9 pr-8"
                        max={100}
                        min={0}
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">%</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Input placeholder="Optional feedback..." className="h-9 text-sm" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}