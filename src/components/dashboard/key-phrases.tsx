"use client";

import { useEffect, useState, useTransition } from 'react';
import { generateKeyPhrases } from '@/app/actions';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import type { Review } from '@/lib/mock-data';

export default function KeyPhrases({ reviews }: { reviews?: Review[] }) {
  const [phrases, setPhrases] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    if (!reviews || reviews.length === 0) {
      setPhrases([]);
      return;
    }

    startTransition(async () => {
      const reviewText = reviews.map(r => r.text).join('\n');
      const result = await generateKeyPhrases(reviewText);
      
      if (result.some(p => p.toLowerCase().includes("error"))) {
        toast({
          variant: "destructive",
          title: "AI Analysis Failed",
          description: "Could not extract key phrases. Please check the server logs or try again later.",
        });
        setPhrases([]);
      } else {
        setPhrases(result);
      }
    });
  }, [reviews, toast]);

  if (isPending) {
    return (
      <div className="flex flex-wrap gap-2">
        {[...Array(10)].map((_, i) => (
          <Skeleton key={i} className="h-7 w-24 rounded-full" />
        ))}
      </div>
    );
  }
  
  if (phrases.length === 0) {
    return <p className="text-sm text-muted-foreground">No key phrases were extracted.</p>
  }

  return (
    <div className="flex flex-wrap gap-2">
      {phrases.map((phrase, index) => (
        <Badge key={index} variant="secondary" className="text-sm cursor-pointer hover:bg-primary/10">
          {phrase}
        </Badge>
      ))}
    </div>
  );
}
