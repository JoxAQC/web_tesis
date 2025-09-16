import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Review } from '@/lib/mock-data';

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const emptyStars = 5 - fullStars;

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
      ))}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-4 w-4 text-muted-foreground/30 fill-muted-foreground/20" />
      ))}
    </div>
  );
};

export default function RecentReviews({ reviews }: { reviews?: Review[] }) {
  if (!reviews || reviews.length === 0) {
    return <p className="text-sm text-muted-foreground">No recent reviews available.</p>;
  }
  
  return (
    <ScrollArea className="h-96 w-full">
      <div className="space-y-4 pr-4">
        {reviews.map((review, index) => (
          <Card key={index} className="bg-card hover:bg-secondary/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarImage src={`https://avatar.vercel.sh/${review.author}.png`} alt={review.author} />
                  <AvatarFallback>{review.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-semibold text-sm">{review.author}</p>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-sm text-muted-foreground">{review.text}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
}
