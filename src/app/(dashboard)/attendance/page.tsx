"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, XCircle, Clock, Save } from "lucide-react"
import { MOCK_STUDENTS } from "@/lib/mock-data"
import { toast } from "@/hooks/use-toast"

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>(
    Object.fromEntries(MOCK_STUDENTS.map(s => [s.id, 'Present']))
  )

  const updateStatus = (studentId: string, status: 'Present' | 'Absent' | 'Late') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }))
  }

  const handleSave = () => {
    toast({
      title: "Attendance Saved",
      description: `Successfully recorded attendance for ${MOCK_STUDENTS.length} students.`,
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-headline font-bold text-primary">Attendance Tracker</h2>
          <p className="text-muted-foreground">Class: 10th Grade • Subject: Mathematics</p>
        </div>
        <div className="flex items-center gap-3">
          <Select defaultValue="today">
            <SelectTrigger className="w-[180px] bg-white">
              <SelectValue placeholder="Select Date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today, Oct 14</SelectItem>
              <SelectItem value="yesterday">Yesterday, Oct 13</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleSave} className="bg-primary text-white shadow-lg">
            <Save className="mr-2 h-4 w-4" /> Save Record
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="font-semibold py-4">Student ID</TableHead>
                <TableHead className="font-semibold py-4">Full Name</TableHead>
                <TableHead className="font-semibold py-4">Status</TableHead>
                <TableHead className="text-right font-semibold py-4">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_STUDENTS.map((student) => (
                <TableRow key={student.id} className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-mono text-xs">{student.id}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        attendance[student.id] === 'Present' ? 'default' : 
                        attendance[student.id] === 'Absent' ? 'destructive' : 'secondary'
                      }
                      className="px-3"
                    >
                      {attendance[student.id]}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        size="sm" 
                        variant={attendance[student.id] === 'Present' ? 'default' : 'outline'}
                        onClick={() => updateStatus(student.id, 'Present')}
                        className="h-8 px-2"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant={attendance[student.id] === 'Absent' ? 'destructive' : 'outline'}
                        onClick={() => updateStatus(student.id, 'Absent')}
                        className="h-8 px-2"
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant={attendance[student.id] === 'Late' ? 'secondary' : 'outline'}
                        onClick={() => updateStatus(student.id, 'Late')}
                        className="h-8 px-2"
                      >
                        <Clock className="h-4 w-4" />
                      </Button>
                    </div>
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