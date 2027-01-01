export const chartTopics = [
  {
    title: 'Good visualization',
    objective: 'Explain what a useful visualization reveals.',
    guide: 'Nathan Yau describes good visualization as a way to see trends, patterns, and outliers you might miss in the raw data. Start with what your audience needs to notice, not how to decorate the page.',
    example: 'A chart of daily attendance can reveal a recurring Friday dip that is easy to miss in a spreadsheet.',
  },
  {
    title: 'Relationships',
    objective: 'Choose between a scatter plot and a bubble chart.',
    guide: 'Use a scatter plot to compare two numerical variables. Look for correlation, clusters, and unusual points. A bubble chart adds a third number by varying the area of the circles.',
    example: 'Plot ad spend against sales, then use bubble area to show profit.',
  },
  {
    title: 'Categorical data',
    objective: 'Compare categories and explain when a pie chart works.',
    guide: 'Bars make it easy to compare magnitudes and rank categories. Keep the number of categories manageable. A pie chart can show a simple part-to-whole split, but angles are harder to compare than lengths. Use few slices and label them directly.',
    example: 'Rank the vote counts for six candidates with sorted horizontal bars.',
  },
  {
    title: 'Distributions',
    objective: 'Read a histogram and a box plot.',
    guide: 'A histogram groups numeric values into intervals called bins to show the shape of a distribution. A box plot summarizes it with a median, quartiles, and whiskers. Points beyond the whiskers may be potential outliers.',
    example: 'Use a histogram to see the spread of wait times and box plots to compare wait times across clinics.',
  },
  {
    title: 'Change and composition',
    objective: 'Match a line, stacked area, or stacked bar chart to the story.',
    guide: 'Use a line chart to trace change over time. A stacked area chart shows both the overall total and how it breaks down over time. In a standard stacked bar, the full bar is the total and each segment is one part.',
    example: 'Use stacked areas to show how total monthly site traffic and the mix of referral sources change together.',
  },
] as const

type Question = readonly [topic: number, prompt: string, options: readonly [string, string, string, string], explanation: string]

// Adapted from the supplied Chart Showdown game. The correct option is listed first and shuffled during play.
export const chartQuestions: readonly Question[] = [
  [0, 'According to Yau, what does a good visualization help you do?', ['See what you might miss in the raw data', 'Skip the underlying data entirely', 'Make every value look equally important', 'Decorate an otherwise plain report'], 'A chart earns its place by revealing something the raw data alone does not make obvious.'],
  [0, 'Which three things does Yau say a visualization lets you see?', ['Trends, patterns, and outliers', 'Budgets, deadlines, and owners', 'Fonts, colors, and margins', 'Sources, footnotes, and captions'], 'Trends, patterns, and outliers give the audience a way to make sense of the data.'],
  [0, 'What produces Yau’s “moment of bliss”?', ['Noticing something for the first time that was in the data all along', 'Finishing a chart before the deadline', 'Using as many colors as possible', 'Finding a template that fits'], 'Good visualization can make a previously hidden insight suddenly clear.'],
  [1, 'What does a scatter plot show the relationship between?', ['Two numerical variables, one on each axis', 'One category and its total', 'Three variables using bubble size', 'A single value tracked only over time'], 'The two values determine each point’s x and y position.'],
  [1, 'What is a scatter plot especially good at revealing?', ['Correlation, clusters, and outliers', 'Exact shares of a whole', 'Quartiles and medians', 'Running totals over months'], 'The positions of the points reveal relationships, groupings, and unusual observations.'],
  [1, 'How does a bubble chart represent a third variable?', ['With the size of each bubble', 'With the color of axis labels', 'With the width of gridlines', 'With the order of the points'], 'Bubble area adds a third numerical encoding to the x and y positions.'],
  [1, 'Which task calls for a bubble chart rather than a scatter plot?', ['Compare ad spend and sales, using size to show profit', 'Compare sales across five regions', 'Track traffic month by month', 'Show how ages are distributed'], 'Ad spend, sales, and profit call for three encodings: x, y, and bubble area.'],
  [2, 'Why keep a bar chart to a small number of categories when possible?', ['It makes category comparisons easier', 'It turns the bars into a time series', 'It makes the values add up to 100%', 'It prevents the use of direct labels'], 'As a rule of thumb, fewer than seven categories can make a compact chart easier to scan; this is not a hard limit.'],
  [2, 'What task suits a horizontal bar chart?', ['Ranking candidates by vote count', 'Tracking stock prices over a year', 'Showing quartiles and outliers', 'Relating two numerical variables'], 'Sorted horizontal bars are easy to compare and leave room for category labels.'],
  [2, 'What are simple stacked bars useful for?', ['Showing parts of a whole', 'Finding outliers in a distribution', 'Showing correlation between two variables', 'Tracking a single trend line'], 'Each segment shows a part, and the whole bar shows the total.'],
  [2, 'When is a pie chart most defensible?', ['With five or fewer ordered slices, direct labels, and intentional color', 'With twelve slices in rainbow colors', 'When the values do not form a whole', 'With a legend far from the chart'], 'Few slices and direct labels help readers interpret a simple part-to-whole chart.'],
  [2, 'What is a common criticism of pie charts?', ['Angles are harder to compare than bar lengths', 'They cannot represent a whole', 'They only work with two numerical variables', 'They always need bubble sizes'], 'Similar angles can be hard to distinguish, and extra slices crowd the labels.'],
  [3, 'A histogram groups continuous values into what?', ['Intervals, or bins', 'Separate colored slices', 'Single points on two axes', 'Stacked layers by category'], 'Counting values in each bin shows the shape of a distribution.'],
  [3, 'What does a histogram show that a category bar chart does not?', ['The distribution of a continuous variable such as age or weight', 'The ranking of election results', 'The relationship among three variables', 'The change in one value over years'], 'The bars in a histogram correspond to numerical intervals, not separate categories.'],
  [3, 'What does a box plot use to summarize a distribution?', ['Quartiles, the median, whiskers, and potential outliers', 'Bins and frequency counts', 'Bubble sizes and axes', 'Stacked segments and totals'], 'Box plots condense the distribution into a few statistics and can flag unusual points.'],
  [3, 'What do points beyond a box plot’s whiskers usually mark?', ['Potential outliers', 'The median', 'The first quartile', 'Bin width'], 'Points outside the whiskers are candidates for closer examination, not necessarily errors.'],
  [4, 'What is a line chart best suited to track?', ['Change over time, such as stock prices or web traffic', 'Part-to-whole shares at one moment', 'The spread of one sample', 'Correlation between two variables'], 'Connecting points across time makes the trend easy to follow.'],
  [4, 'What does a stacked area chart show?', ['The total and its composition over time', 'Only the median of a distribution', 'Frequency counts in bins', 'The correlation between x and y'], 'The full height shows the total at each time, and the layers show its components.'],
  [4, 'What does the full length of a standard stacked bar represent?', ['The total, with each segment showing a part', 'The median, with segments as quartiles', 'One variable with no parts', 'The number of bins'], 'Adding the segment values gives the total represented by the whole bar.'],
  [4, 'Which chart shows monthly website traffic totals and how much comes from each source?', ['Stacked area chart', 'Scatter plot', 'Pie chart', 'Box plot'], 'Stacked areas show how the total and its composition change together over time.'],
]
