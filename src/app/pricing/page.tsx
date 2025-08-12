export const dynamic = 'force-dynamic';

import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CheckCircle, XCircle, ArrowRight } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Firebase Hosting Plans
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                Choose the plan that's right for your project. Start for free and scale as you grow.
              </p>
            </div>

            <Card className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-1/3 text-lg font-bold text-foreground">Feature</TableHead>
                      <TableHead className="text-center text-lg font-bold text-primary">Spark Plan (Free)</TableHead>
                      <TableHead className="text-center text-lg font-bold text-secondary">Blaze Plan (Pay-as-you-go)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-semibold">Cost</TableCell>
                      <TableCell className="text-center font-bold text-primary">$0 / month</TableCell>
                      <TableCell className="text-center font-bold text-secondary">Pay for what you use</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Hosting Storage</TableCell>
                      <TableCell className="text-center">10 GB</TableCell>
                      <TableCell className="text-center">Starts with 10 GB free, then $0.026/GB</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Data Transfer</TableCell>
                      <TableCell className="text-center">360 MB / day</TableCell>
                      <TableCell className="text-center">Starts with 10 GB/month free, then $0.15/GB</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Custom Domain & SSL</TableCell>
                      <TableCell className="text-center flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Included</TableCell>
                      <TableCell className="text-center flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Included</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Overage Behavior</TableCell>
                      <TableCell className="text-center flex items-center justify-center"><XCircle className="w-5 h-5 text-red-500 mr-2" /> Site stops working</TableCell>
                      <TableCell className="text-center flex items-center justify-center"><CheckCircle className="w-5 h-5 text-green-500 mr-2" /> Site scales automatically</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-semibold">Best For</TableCell>
                      <TableCell className="text-center text-sm text-muted-foreground">Personal projects, prototypes, and apps with low traffic.</TableCell>
                      <TableCell className="text-center text-sm text-muted-foreground">Production apps, businesses, and sites expecting to grow.</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
            </Card>
            
            <div className="text-center mt-12">
                <h3 className="text-xl font-bold">Ready to Get Started?</h3>
                <p className="text-muted-foreground mt-2">The Blaze plan includes the Spark plan's free tier. You only pay for what you use beyond the free limits.</p>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
