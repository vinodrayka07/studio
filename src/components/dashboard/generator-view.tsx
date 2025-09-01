"use client";

import { useState } from "react";
import { Loader2, Sparkles, Wand2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { handleGenerateLayout } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LandingPagePreview, type LandingPageContent } from "./landing-page-preview";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  prompt: z.string().min(20, {
    message: "Please provide a more detailed description (at least 20 characters).",
  }),
});

interface AiOutput {
  layout: string;
  visualContentSuggestions: string;
}

export function GeneratorView() {
  const [aiOutput, setAiOutput] = useState<AiOutput | null>(null);
  const [pageContent, setPageContent] = useState<LandingPageContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "A B2B SaaS company providing an AI-powered data analytics platform for enterprise clients. The goal is to generate leads. The style should be modern, clean, and trustworthy, with a focus on showcasing the platform's key features and benefits.",
    },
  });
  
  const editorForm = useForm<LandingPageContent>({
    values: pageContent ?? undefined,
  });

  const parseLayout = (layoutText: string): LandingPageContent => {
    const content: LandingPageContent = {
      hero: { title: "Unlock Your Data's Potential", subtitle: "Our AI-powered platform provides actionable insights for your business.", cta: "Request a Demo" },
      features: [
        { title: "Advanced Analytics", description: "Leverage machine learning to uncover deep insights.", icon: "BarChart" },
        { title: "Real-time Dashboards", description: "Monitor your KPIs with our intuitive and customizable dashboards.", icon: "LayoutDashboard" },
        { title: "Seamless Integration", description: "Connect to hundreds of data sources with our robust API.", icon: "Database" },
      ],
      testimonial: { quote: "This platform has revolutionized how we approach data. We've seen a 30% increase in efficiency.", author: "Jane Doe, CEO of TechCorp" },
      cta: { title: "Ready to get started?", subtitle: "Schedule a free consultation with our experts today.", cta: "Contact Sales" },
    };

    const lines = layoutText.split('\n');
    let currentSection: keyof LandingPageContent | null = null;
    let featureIndex = 0;

    for (const line of lines) {
        if (line.startsWith('Hero Section:')) currentSection = 'hero';
        else if (line.startsWith('Features Section:')) currentSection = 'features';
        else if (line.startsWith('Testimonial Section:')) currentSection = 'testimonial';
        else if (line.startsWith('Call-to-Action (CTA) Section:')) currentSection = 'cta';
        
        if (line.includes('Headline:')) content.hero.title = line.split('Headline:')[1].trim();
        if (line.includes('Subheading:')) content.hero.subtitle = line.split('Subheading:')[1].trim();
        if (line.includes('CTA Button:')) content.hero.cta = line.split('CTA Button:')[1].trim().replace(/"/g, '');

        if (currentSection === 'features' && line.match(/Feature \d+:/)) {
            if (featureIndex < content.features.length) {
                content.features[featureIndex].title = line.split(':')[1].trim();
            }
            featureIndex++;
        }
        if (currentSection === 'features' && line.startsWith('Description:') && featureIndex > 0) {
           if (featureIndex-1 < content.features.length) {
                content.features[featureIndex-1].description = line.split(':')[1].trim();
           }
        }
        if (currentSection === 'testimonial' && line.includes('Quote:')) content.testimonial.quote = line.split('Quote:')[1].trim().replace(/"/g, '');
        if (currentSection === 'testimonial' && line.includes('Author:')) content.testimonial.author = line.split('Author:')[1].trim();

        if (currentSection === 'cta' && line.includes('Headline:')) content.cta.title = line.split('Headline:')[1].trim();
        if (currentSection === 'cta' && line.includes('Subheading:')) content.cta.subtitle = line.split('Subheading:')[1].trim();
        if (currentSection === 'cta' && line.includes('CTA Button:')) content.cta.cta = line.split('CTA Button:')[1].trim().replace(/"/g, '');
    }

    return content;
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAiOutput(null);
    setPageContent(null);
    try {
      const result = await handleGenerateLayout({ prompt: values.prompt });
      setAiOutput(result);
      const parsedContent = parseLayout(result.layout);
      setPageContent(parsedContent);
      editorForm.reset(parsedContent);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error generating the landing page. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const handleEditorSubmit = editorForm.handleSubmit((data) => {
    setPageContent(data);
    toast({
        title: "Page Updated",
        description: "Your changes have been applied to the preview.",
    });
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>1. Describe Your Business</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="prompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., A B2B SaaS company providing AI-powered data analytics..."
                          className="min-h-[160px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Generate Page
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        {pageContent && (
            <Card>
            <CardHeader>
                <CardTitle>2. Edit Content</CardTitle>
            </CardHeader>
            <CardContent>
                 <Form {...editorForm}>
                    <form onSubmit={handleEditorSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="font-semibold font-headline">Hero Section</h3>
                             <FormField control={editorForm.control} name="hero.title" render={({ field }) => (
                                <FormItem><FormLabel>Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                            )} />
                            <FormField control={editorForm.control} name="hero.subtitle" render={({ field }) => (
                                <FormItem><FormLabel>Subtitle</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl></FormItem>
                            )} />
                        </div>
                         <div className="space-y-2">
                            <h3 className="font-semibold font-headline">Features Section</h3>
                            {pageContent.features.map((_, index) => (
                                <div key={index} className="p-3 border rounded-md space-y-2">
                                    <FormField control={editorForm.control} name={`features.${index}.title`} render={({ field }) => (
                                        <FormItem><FormLabel>Feature {index + 1} Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                                    )} />
                                    <FormField control={editorForm.control} name={`features.${index}.description`} render={({ field }) => (
                                        <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea rows={2} {...field} /></FormControl></FormItem>
                                    )} />
                                </div>
                            ))}
                        </div>
                        <Button type="submit" className="w-full">Update Page Preview</Button>
                    </form>
                 </Form>
            </CardContent>
            </Card>
        )}
      </div>
      <div className="lg:col-span-2">
        <Card className="min-h-[600px]">
          <CardHeader>
            <CardTitle>3. Preview &amp; Architectural Sample</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">Generating your landing page...</p>
              </div>
            )}
            {!isLoading && !pageContent && (
                <div className="flex flex-col items-center justify-center h-96 text-center">
                    <div className="p-4 bg-muted rounded-full mb-4">
                        <Wand2 className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold font-headline">Your page will appear here</h3>
                    <p className="text-muted-foreground">Describe your business to get started.</p>
                </div>
            )}
            {pageContent && <LandingPagePreview content={pageContent} />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
