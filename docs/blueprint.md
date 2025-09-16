# **App Name**: Review Insights

## Core Features:

- URL Input & Analysis: Accept a Google Maps URL for a business and trigger the analysis of its reviews via a connected backend.
- Integrated Map Search: Allow users to search for businesses directly through an embedded map interface, automatically populating the URL for analysis. Uses the Maps API for location search and selection. Provides suggested URLs for locations found in the map interface. NOTE: due to limitations in maps API without an account, location finding will happen with a regular searchbox instead.
- Loading Animation: Display a loading animation while the reviews are being analyzed, providing visual feedback to the user during processing.
- Lexicon Analysis Display: Visualize sentiment analysis results obtained using the Lexicon method via charts.  Specifically: display sentiment scores over time and other relevant metrics.
- BETO Analysis Display: Visualize sentiment analysis results obtained using the BETO model via charts. Specifically: display sentiment scores over time and other relevant metrics.
- Key Phrase Extraction Tool: Extract key phrases from customer reviews using AI and present them in a tag cloud or list, allowing users to quickly identify common themes and topics.
- Dashboard Layout: Organize results in a modern dashboard layout. All plots and metrics should be rendered using responsive components.

## Style Guidelines:

- Primary color: Deep Indigo (#3F51B5) to evoke trust and insight.
- Background color: Light Gray (#F5F5F5) for a clean and modern look.
- Accent color: Teal (#009688) to highlight key data points and interactive elements.
- Body and headline font: 'Inter', a sans-serif font, will be used throughout for a clean, modern look.
- Use minimalist icons to represent different data categories and functionalities. Ensure icons are consistent in style and weight.
- Implement a grid-based layout to ensure responsiveness and visual consistency across devices. Utilize card-based components to display individual metrics and charts.
- Incorporate subtle transitions and animations to enhance user experience, such as a smooth loading animation and animated chart updates.