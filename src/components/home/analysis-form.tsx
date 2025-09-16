"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, MapPin, Search } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { suggestedLocations } from '@/lib/mock-data';
import { analyzeUrl } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useAnalysisStore } from '@/hooks/use-analysis-store';

const formSchema = z.object({
  url: z.string().url({ message: "Please enter a valid Google Maps URL." }),
});

export default function AnalysisForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const { toast } = useToast();
  const { setResults } = useAnalysisStore();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResults(null);
    const analysisResults = await analyzeUrl(values.url);

    if (analysisResults.error) {
       toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: analysisResults.error,
      });
      setLoading(false);
    } else {
      setResults(analysisResults);
      router.push('/dashboard');
    }
  }

  return (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormControl>
                      <div className="relative">
                        <Input
                          placeholder="Paste a Google Maps URL here"
                          {...field}
                          className="pr-10 h-12 text-base"
                          disabled={loading}
                        />
                         <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                          <PopoverTrigger asChild>
                            <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10" type="button" aria-label="Search for a business">
                              <Search className="h-5 w-5" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="p-0 w-[300px] sm:w-[400px]" align="end">
                             <Command>
                              <CommandInput placeholder="Search for a business..." />
                              <CommandList>
                                <CommandEmpty>No locations found.</CommandEmpty>
                                <CommandGroup heading="Suggestions">
                                  {suggestedLocations.map((location) => (
                                    <CommandItem
                                      key={location.url}
                                      onSelect={() => {
                                        form.setValue('url', location.url, { shouldValidate: true });
                                        setPopoverOpen(false);
                                      }}
                                    >
                                      <MapPin className="mr-2 h-4 w-4" />
                                      <span>{location.name}</span>
                                    </CommandItem>
                                  ))}
                                </CommandGroup>
                              </CommandList>
                            </Command>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} size="lg" className="w-full sm:w-auto">
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Reviews'
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Or click the search icon to find a business.
            </p>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
