import { Suspense } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { analysisData } from '@/lib/mock-data';
import SentimentOverTimeChart from '@/components/dashboard/sentiment-over-time-chart';
import SentimentDistributionChart from '@/components/dashboard/sentiment-distribution-chart';
import KeyPhrases from '@/components/dashboard/key-phrases';
import RecentReviews from '@/components/dashboard/recent-reviews';
import { Skeleton } from '@/components/ui/skeleton';

// Simulate a delay for data fetching
async function getAnalysisData() {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return analysisData;
}

export default async function DashboardPage() {
  const data = await getAnalysisData();

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Analysis Dashboard</h1>
        <p className="text-muted-foreground">Showing results for: Global Insurance Co.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="md:col-span-2 lg:col-span-2">
          <CardHeader>
            <CardTitle>Key Phrase Extraction</CardTitle>
            <CardDescription>Common themes found in reviews by AI.</CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<div className="flex flex-wrap gap-2">{[...Array(10)].map((_, i) => (<Skeleton key={i} className="h-7 w-24 rounded-full" />))}</div>}>
              <KeyPhrases />
            </Suspense>
          </CardContent>
        </Card>
        
        <Card className="md:col-span-2 lg:col-span-2">
           <CardHeader>
            <CardTitle>Recent Reviews</CardTitle>
            <CardDescription>A snapshot of the latest customer feedback.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentReviews />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Lexicon: Sentiment Over Time</CardTitle>
            <CardDescription>Monthly sentiment trends based on Lexicon analysis.</CardDescription>
          </CardHeader>
          <CardContent>
            <SentimentOverTimeChart data={data.lexicon.sentimentOverTime} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lexicon: Distribution</CardTitle>
            <CardDescription>Overall sentiment breakdown.</CardDescription>
          </CardHeader>
          <CardContent>
            <SentimentDistributionChart data={data.lexicon.sentimentDistribution} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>BETO: Distribution</CardTitle>
            <CardDescription>Overall sentiment breakdown.</CardDescription>
          </CardHeader>
          <CardContent>
            <SentimentDistributionChart data={data.beto.sentimentDistribution} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>BETO: Sentiment Over Time</CardTitle>
             <CardDescription>Monthly sentiment trends based on BETO model.</CardDescription>
          </CardHeader>
          <CardContent>
            <SentimentOverTimeChart data={data.beto.sentimentOverTime} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
