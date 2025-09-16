import Image from 'next/image';
import AnalysisForm from '@/components/home/analysis-form';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, Bot, LayoutDashboard, Search } from 'lucide-react';

const features = [
  {
    icon: <BarChart3 className="w-8 h-8 text-accent" />,
    title: "Sentiment Analysis",
    description: "Visualize sentiment trends with in-depth Lexicon and BETO analysis.",
  },
  {
    icon: <Bot className="w-8 h-8 text-accent" />,
    title: "AI Key Phrases",
    description: "Our AI extracts the most common topics and phrases from reviews.",
  },
  {
    icon: <Search className="w-8 h-8 text-accent" />,
    title: "Integrated Search",
    description: "Find businesses directly without leaving the app.",
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-accent" />,
    title: "Modern Dashboard",
    description: "All insights are presented in a clean, responsive dashboard.",
  },
];

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === "hero-background");
  const galleryImages = placeholderImages.filter(p => p.id.startsWith("gallery-"));

  return (
    <div className="flex flex-col min-h-[calc(100vh-3.5rem)]">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover z-0 opacity-10 dark:opacity-[0.03]"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-4 font-headline">
              Unlock Actionable Insights from Google Maps Reviews
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Turn customer feedback into business growth. Our AI-powered tool analyzes sentiments and extracts key topics to give you a competitive edge.
            </p>
            <div className="max-w-2xl mx-auto">
              <AnalysisForm />
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Why Review Insights?</h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              Go beyond star ratings. Understand the 'why' behind your customer reviews.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
            {features.map((feature, index) => (
              <Card key={index} className="h-full bg-card/50 text-center">
                <CardHeader className="items-center">
                  {feature.icon}
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Visual Insights</h2>
            <p className="mt-4 text-muted-foreground md:text-xl">
              A quick look at what our analysis can provide.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-12">
            {galleryImages.map((image) => (
              <div key={image.id} className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={image.imageHint}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
