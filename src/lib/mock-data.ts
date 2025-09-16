export type Review = {
  author: string;
  rating: number;
  text: string;
};

export const suggestedLocations = [
  { name: "Global Insurance Co.", url: "https://maps.app.goo.gl/example1" },
  { name: "SecureLife Assurance", url: "https://maps.app.goo.gl/example2" },
  { name: "Trusty Shield Insurance", url: "https://maps.app.goo.gl/example3" },
];

const generateSentimentData = (months: number) => {
  const data = [];
  const today = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    data.push({
      date: date.toLocaleString('default', { month: 'short' }),
      positive: Math.floor(Math.random() * 50) + 50,
      negative: Math.floor(Math.random() * 20) + 5,
      neutral: Math.floor(Math.random() * 15) + 5,
    });
  }
  return data;
};

const sentimentDistribution = [
  { name: 'Positive', value: 400, fill: 'hsl(var(--chart-2))' },
  { name: 'Negative', value: 150, fill: 'hsl(var(--destructive))' },
  { name: 'Neutral', value: 100, fill: 'hsl(var(--muted-foreground))' },
];

export const sampleReviews: Review[] = [
  {
    author: "John D.",
    rating: 5,
    text: "The customer service was exceptional! They resolved my issue within minutes. Highly recommend this company for their efficiency and professionalism.",
  },
  {
    author: "Jane S.",
    rating: 2,
    text: "Had a very frustrating experience. The waiting time was too long, and the staff seemed unhelpful. The process is not streamlined at all.",
  },
  {
    author: "Mike P.",
    rating: 4,
    text: "Good service overall, but the pricing could be more transparent. The online portal is easy to use, which is a big plus.",
  },
  {
    author: "Sarah B.",
    rating: 1,
    text: "Absolutely terrible. They made a mistake on my policy and it took weeks to get it corrected. Avoid if you can.",
  },
];

export const analysisData = {
  lexicon: {
    sentimentOverTime: generateSentimentData(12),
    sentimentDistribution: sentimentDistribution,
  },
  beto: {
    sentimentOverTime: generateSentimentData(12).map(d => ({
      ...d,
      positive: Math.max(0, d.positive + Math.floor(Math.random() * 20) - 10),
      negative: Math.max(0, d.negative + Math.floor(Math.random() * 10) - 5),
    })),
    sentimentDistribution: [
      { name: 'Positive', value: 450, fill: 'hsl(var(--chart-2))' },
      { name: 'Negative', value: 120, fill: 'hsl(var(--destructive))' },
      { name: 'Neutral', value: 80, fill: 'hsl(var(--muted-foreground))' },
    ],
  },
  reviews: sampleReviews
};
