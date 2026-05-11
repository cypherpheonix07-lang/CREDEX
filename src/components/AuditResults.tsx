'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, Calendar, AlertTriangle, CheckCircle, ArrowRight, Share2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AuditResult, Recommendation } from '@/types/audit';

interface AuditResultsProps {
  result: AuditResult;
  onShare?: () => void;
  onLeadCapture?: () => void;
  aiSummary?: string;
}

export const AuditResults: React.FC<AuditResultsProps> = ({ result, onShare, onLeadCapture, aiSummary }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-green-50 to-emerald-100 border-green-200 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <TrendingDown className="w-24 h-24 text-green-600" />
            </div>
            <CardHeader>
              <CardTitle className="text-green-800 font-medium">Total Monthly Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-black text-green-600 tracking-tight">
                ${result.totalMonthlySavings.toLocaleString()}
              </div>
              <p className="mt-2 text-green-700/80 font-medium flex items-center gap-1">
                Found {result.recommendations.length} optimization opportunities
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 shadow-xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Calendar className="w-24 h-24 text-blue-600" />
            </div>
            <CardHeader>
              <CardTitle className="text-blue-800 font-medium">Projected Annual Savings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-5xl font-black text-blue-600 tracking-tight">
                ${result.totalAnnualSavings.toLocaleString()}
              </div>
              <p className="mt-2 text-blue-700/80 font-medium">
                Equivalent to 1-2 junior engineers
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* AI Summary Section */}
      {aiSummary && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-primary/20 bg-primary/5 border-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-primary">
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed text-slate-700 italic">
                "{aiSummary}"
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Recommendations Table */}
      <Card className="shadow-xl border-slate-200">
        <CardHeader>
          <CardTitle>Optimization Breakdown</CardTitle>
          <CardDescription>Per-tool analysis and recommended actions.</CardDescription>
        </CardHeader>
        <CardContent>
          {result.recommendations.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tool</TableHead>
                    <TableHead>Current Plan</TableHead>
                    <TableHead>Recommended Action</TableHead>
                    <TableHead className="text-right">Monthly Savings</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {result.recommendations.map((rec, index) => (
                    <TableRow key={index} className="group hover:bg-slate-50 transition-colors">
                      <TableCell className="font-bold">{rec.toolName}</TableCell>
                      <TableCell className="text-slate-500">{rec.currentPlan} (${rec.currentCost})</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                          rec.severity === 'high' ? 'bg-red-100 text-red-700' : 
                          rec.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {rec.recommendedAction}
                        </span>
                      </TableCell>
                      <TableCell className="text-right font-black text-green-600">
                        ${rec.savingsPerMonth}
                      </TableCell>
                      <TableCell className="max-w-xs text-sm text-slate-600 leading-snug">
                        {rec.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="py-12 text-center space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <h3 className="text-2xl font-bold">Your stack is already optimal!</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                You're spending well on AI tools. We'll notify you when new optimizations apply to your stack.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* CTAs */}
      {(onLeadCapture || onShare) && (
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center pt-4">
          {onLeadCapture && (
            <Button size="lg" className="w-full md:w-auto gap-2 shadow-lg" onClick={onLeadCapture}>
              <Mail className="w-4 h-4" /> Get Full Report via Email
            </Button>
          )}
          {onShare && (
            <Button variant="outline" size="lg" className="w-full md:w-auto gap-2" onClick={onShare}>
              <Share2 className="w-4 h-4" /> Share This Audit
            </Button>
          )}
        </div>
      )}

      {/* Credex CTA */}
      {result.shouldShowCredexCTA && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-4"
        >
          <Card className="bg-slate-900 text-white border-none shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl -mr-32 -mt-32 rounded-full" />
            <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8 relative z-10">
              <div className="flex-1 space-y-4 text-center md:text-left">
                <h3 className="text-3xl font-black tracking-tight">
                  Capture More Savings with Credex
                </h3>
                <p className="text-slate-300 text-lg">
                  You're spending enough on AI that you could benefit from direct infrastructure credits. 
                  Get access to $10k+ in credits for Claude, OpenAI, and Gemini.
                </p>
                <Button variant="default" size="lg" className="bg-white text-slate-900 hover:bg-slate-100 font-bold px-8">
                  Book Free 15-Min Audit Call <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              <div className="w-32 h-32 flex items-center justify-center bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
                <TrendingDown className="w-16 h-16 text-primary" />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};
