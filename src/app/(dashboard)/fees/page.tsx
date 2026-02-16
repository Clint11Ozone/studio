"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { MOCK_STUDENTS } from "@/lib/mock-data"
import { CreditCard, Download, ExternalLink, ShieldCheck } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function FeesPage() {
  const [selectedStudent] = useState(MOCK_STUDENTS[0])

  const handlePayment = () => {
    toast({
      title: "Redirecting to Payment Gateway",
      description: "We are securely connecting to the payment processor.",
    })
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-headline font-bold text-primary">Fee Management</h2>
        <p className="text-muted-foreground">View and settle outstanding educational expenses.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden bg-white">
            <CardHeader className="border-b bg-muted/20">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-headline text-lg">Billing Overview</CardTitle>
                  <CardDescription>Academic Session 2023-24</CardDescription>
                </div>
                <Badge variant="outline" className="bg-white">Invoice #INV-2023-001</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Tuition Fee (Quarter 3)</TableCell>
                    <TableCell className="text-right">$3,500.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Lab & Technology Fee</TableCell>
                    <TableCell className="text-right">$1,200.00</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Library Dues</TableCell>
                    <TableCell className="text-right">$300.00</TableCell>
                  </TableRow>
                  <TableRow className="bg-muted/30 font-bold text-lg">
                    <TableCell>Total Payable</TableCell>
                    <TableCell className="text-right text-primary">${selectedStudent.fees.total.toLocaleString()}.00</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm overflow-hidden bg-white">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Transaction History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Reference</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {selectedStudent.fees.history.map((tx, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{tx.date}</TableCell>
                      <TableCell className="font-mono text-xs uppercase">TXN-{idx+1024}</TableCell>
                      <TableCell>{tx.method}</TableCell>
                      <TableCell className="text-right font-medium text-green-600">${tx.amount.toLocaleString()}.00</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-lg bg-primary text-white overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <CreditCard className="h-24 w-24" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline">Due Amount</CardTitle>
              <CardDescription className="text-white/60">Payable by end of month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold font-headline mb-6">
                ${selectedStudent.fees.due.toLocaleString()}.00
              </div>
              <Button onClick={handlePayment} className="w-full bg-secondary text-primary hover:bg-secondary/90 font-bold py-6 text-lg">
                Pay Securely Now
              </Button>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/60">
                <ShieldCheck className="h-3 w-3" />
                PCI-DSS Compliant Payments
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="font-headline text-sm">Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                For scholarship inquiries or payment plans, contact the accounts office.
              </p>
              <Button variant="outline" className="w-full text-xs h-8">
                Contact Accounts <ExternalLink className="ml-2 h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}