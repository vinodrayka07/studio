"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2, TestTube2 } from "lucide-react";
import { handleAnalyzePage } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import type { AnalyzeLandingPagePerformanceOutput } from "@/ai/flows/analyze-landing-page-performance";

const formSchema = z.object({
  pageContent: z.string().min(50, { message: "Please enter at least 50 characters of HTML content." }),
  conversionRate: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().min(0).max(100, "Must be between 0 and 100")
  ),
  userEngagementMetrics: z.string().min(10, { message: "Please provide some engagement metrics." }),
  businessGoals: z.string().min(10, { message: "Please describe your business goals." }),
});

export function AnalysisView() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeLandingPagePerformanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pageContent: `<html>
  <head><title>My Landing Page</title></head>
  <body>
    <h1>Welcome to SaaSify</h1>
    <p>The best solution for your business needs.</p>
    <button>Sign Up Now</button>
  </body>
</html>`,
      conversionRate: 5.5,
      userEngagementMetrics: '{"bounceRate": "60%", "timeOnPage": "45s"}',
      businessGoals: "Increase qualified leads by 20% in the next quarter.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await handleAnalyzePage({
        ...values,
        conversionRate: values.conversionRate / 100, // Convert to decimal
      });
      setAnalysisResult(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error analyzing the page. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle>Analyze Your Landing Page</CardTitle>
          <CardDescription>Fill in your page details below to get an AI analysis.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="pageContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Page HTML Content</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="min-h-[150px] font-code text-xs" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="conversionRate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Conversion Rate (%)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="userEngagementMetrics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Engagement Metrics (JSON)</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessGoals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Goals</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <TestTube2 className="mr-2 h-4 w-4" />}
                Analyze Performance
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-headline">Analysis Results</h2>
        {isLoading && (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Analyzing your page...</p>
            </div>
        )}
        {!isLoading && !analysisResult && (
            <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed rounded-lg">
                <TestTube2 className="h-10 w-10 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold font-headline">Your analysis will appear here</h3>
                <p className="text-sm text-muted-foreground">Submit your page data to get started.</p>
            </div>
        )}
        {analysisResult && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analysis Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{analysisResult.analysisSummary}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Suggestions for Improvement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: analysisResult.suggestions.replace(/\n/g, '<br />') }} />
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
