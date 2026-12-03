const APTITUDE_QUESTIONS = [
  {
    id: 4,
    title: 'Profit Percentage on Cost Price',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Easy',
    description:
      'A trader buys an article for Rs. 800 and sells it for Rs. 960. Find the profit percentage earned by the trader.',
    options: ['15%', '18%', '20%', '25%'],
    correct_option_index: 2,
    solution_explanation:
      'Profit = Selling Price - Cost Price = 960 - 800 = 160.\nProfit % = (160 / 800) * 100 = 20%.',
    company_tags: 'TCS, Infosys, Wipro, Accenture',
    points: 10,
  },
  {
    id: 24,
    title: 'Cost Price from Loss Percentage',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Easy',
    description:
      'An article is sold for Rs. 680 at a loss of 15%. What was its cost price?',
    options: ['Rs. 780', 'Rs. 800', 'Rs. 820', 'Rs. 850'],
    correct_option_index: 1,
    solution_explanation:
      'Selling Price = 85% of Cost Price.\nCP = 680 / 0.85 = Rs. 800.',
    company_tags: 'TCS, Cognizant, Capgemini',
    points: 10,
  },
  {
    id: 25,
    title: 'Marked Price and Discount',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Medium',
    description:
      'A shopkeeper marks his goods 40% above cost price and offers a 25% discount on the marked price. What is his net profit percentage?',
    options: ['5%', '10%', '12.5%', '15%'],
    correct_option_index: 0,
    solution_explanation:
      'Assume Cost Price = 100.\nMarked Price = 140.\nSelling Price = 140 * (1 - 0.25) = 105.\nProfit % = (105 - 100) / 100 * 100 = 5%.',
    company_tags: 'Amazon, Deloitte, Accenture',
    points: 15,
  },
  {
    id: 26,
    title: 'Equal Cost and Selling Quantities',
    category: 'APTITUDE',
    sub_topic: 'Profit & Loss',
    difficulty: 'Medium',
    description:
      'The cost price of 15 pens equals the selling price of 12 pens. Find the profit percentage.',
    options: ['20%', '22.5%', '25%', '30%'],
    correct_option_index: 2,
    solution_explanation:
      '15 * CP = 12 * SP, so SP / CP = 15 / 12 = 1.25.\nProfit % = (1.25 - 1) * 100 = 25%.',
    company_tags: 'TCS, Infosys, Wipro',
    points: 15,
  },
  {
    id: 6,
    title: 'Work & Time Efficiency Ratio',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Medium',
    description:
      'A can complete a work in 12 days. B is 60% more efficient than A. How many days will B alone take to finish the same work?',
    options: ['6.5 days', '7.5 days', '8 days', '9.5 days'],
    correct_option_index: 1,
    solution_explanation:
      'Efficiency ratio A : B = 100 : 160 = 5 : 8.\nTime ratio A : B = 8 : 5.\nSince 8 units = 12 days, 1 unit = 1.5 days.\nB takes 5 * 1.5 = 7.5 days.',
    company_tags: 'Infosys, Deloitte, Capgemini',
    points: 15,
  },
  {
    id: 27,
    title: 'Two Workers Together',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Easy',
    description:
      'A can complete a project in 10 days and B can complete it in 15 days. How many days will they take working together?',
    options: ['5 days', '6 days', '7.5 days', '8 days'],
    correct_option_index: 1,
    solution_explanation:
      'Combined rate = 1/10 + 1/15 = (3 + 2) / 30 = 5/30 = 1/6 work per day.\nTotal time = 6 days.',
    company_tags: 'TCS, Wipro, Cognizant',
    points: 10,
  },
  {
    id: 28,
    title: 'Pairwise Work Rates',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Hard',
    description:
      'A and B together finish a task in 12 days, B and C in 15 days, and C and A in 20 days. In how many days can A, B, and C finish the task working together?',
    options: ['8 days', '9 days', '10 days', '12 days'],
    correct_option_index: 2,
    solution_explanation:
      '2(A + B + C) = 1/12 + 1/15 + 1/20 = (5 + 4 + 3) / 60 = 12/60 = 1/5.\nA + B + C = 1/10 work per day.\nAll three together take 10 days.',
    company_tags: 'Amazon, Microsoft, Infosys',
    points: 20,
  },
  {
    id: 29,
    title: 'Workforce Joined Mid-Project',
    category: 'APTITUDE',
    sub_topic: 'Time & Work',
    difficulty: 'Medium',
    description:
      '12 workers can complete a job in 18 days. After working for 6 days, 4 more workers join them. How many more days will it take to finish the remaining work?',
    options: ['8 days', '9 days', '10 days', '12 days'],
    correct_option_index: 1,
    solution_explanation:
      'Total work = 12 * 18 = 216 worker-days.\nWork done in 6 days = 12 * 6 = 72 worker-days.\nRemaining = 216 - 72 = 144 worker-days.\nWith 16 workers, remaining days = 144 / 16 = 9 days.',
    company_tags: 'TCS, Accenture, IBM',
    points: 15,
  },
  {
    id: 5,
    title: 'Train Passing a Telegraph Post',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Medium',
    description:
      'A train 150 meters long is running at a speed of 54 km/hr. In how many seconds will it pass a telegraph post standing by the railway track?',
    options: ['8 seconds', '10 seconds', '12 seconds', '15 seconds'],
    correct_option_index: 1,
    solution_explanation:
      'Speed = 54 * (5 / 18) = 15 m/s.\nTime = Distance / Speed = 150 / 15 = 10 seconds.',
    company_tags: 'Cognizant, TCS, IBM',
    points: 15,
  },
  {
    id: 30,
    title: 'Train Crossing a Platform',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Easy',
    description:
      'A 220-meter long train crosses a 280-meter long platform in 25 seconds. What is the speed of the train in km/hr?',
    options: ['60 km/hr', '64 km/hr', '72 km/hr', '75 km/hr'],
    correct_option_index: 2,
    solution_explanation:
      'Total distance = 220 + 280 = 500 m.\nSpeed = 500 / 25 = 20 m/s.\nIn km/hr: 20 * (18 / 5) = 72 km/hr.',
    company_tags: 'TCS, Wipro, Infosys',
    points: 10,
  },
  {
    id: 31,
    title: 'Two Trains in Opposite Directions',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Medium',
    description:
      'Two trains of lengths 140 m and 160 m are running in opposite directions at 42 km/hr and 48 km/hr respectively. How many seconds will they take to cross each other completely?',
    options: ['10 seconds', '12 seconds', '15 seconds', '18 seconds'],
    correct_option_index: 1,
    solution_explanation:
      'Total distance = 140 + 160 = 300 m.\nRelative speed = 42 + 48 = 90 km/hr = 90 * (5 / 18) = 25 m/s.\nTime = 300 / 25 = 12 seconds.',
    company_tags: 'Infosys, Capgemini, Deloitte',
    points: 15,
  },
  {
    id: 32,
    title: 'Faster Train Passing Slower Train',
    category: 'APTITUDE',
    sub_topic: 'Trains & Distance',
    difficulty: 'Hard',
    description:
      'Two trains of lengths 180 m and 120 m run on parallel tracks in the same direction at 72 km/hr and 54 km/hr respectively. How many seconds will the faster train take to completely pass the slower train?',
    options: ['45 seconds', '50 seconds', '60 seconds', '72 seconds'],
    correct_option_index: 2,
    solution_explanation:
      'Total distance = 180 + 120 = 300 m.\nRelative speed = 72 - 54 = 18 km/hr = 18 * (5 / 18) = 5 m/s.\nTime = 300 / 5 = 60 seconds.',
    company_tags: 'TCS, Amazon, Cognizant',
    points: 20,
  },
  {
    id: 33,
    title: 'Price Increase and Consumption Reduction',
    category: 'APTITUDE',
    sub_topic: 'Percentages',
    difficulty: 'Easy',
    description:
      'The price of sugar rises by 25%. By what percentage should a household reduce consumption so that expenditure remains unchanged?',
    options: ['15%', '20%', '22.5%', '25%'],
    correct_option_index: 1,
    solution_explanation:
      'If old price = 100, new price = 125.\nTo spend 100 instead of 125, reduction = (25 / 125) * 100 = 20%.',
    company_tags: 'TCS, Infosys, Accenture',
    points: 10,
  },
  {
    id: 34,
    title: 'Exam Passing Marks Percentage',
    category: 'APTITUDE',
    sub_topic: 'Percentages',
    difficulty: 'Medium',
    description:
      'In an examination, a student scores 35% of the maximum marks and fails by 30 marks. The passing threshold is 40%. Find the maximum marks.',
    options: ['500', '550', '600', '750'],
    correct_option_index: 2,
    solution_explanation:
      'Difference = 40% - 35% = 5% of maximum marks.\n5% = 30 marks, so 100% = 30 * 20 = 600 marks.',
    company_tags: 'Wipro, Cognizant, TCS',
    points: 15,
  },
  {
    id: 35,
    title: 'Successive Population Change',
    category: 'APTITUDE',
    sub_topic: 'Percentages',
    difficulty: 'Easy',
    description:
      'A town has a population of 10,000. It increases by 10% in the first year and decreases by 10% in the second year. What is the population after two years?',
    options: ['9,800', '9,900', '10,000', '10,100'],
    correct_option_index: 1,
    solution_explanation:
      'After year 1: 10,000 * 1.10 = 11,000.\nAfter year 2: 11,000 * 0.90 = 9,900.',
    company_tags: 'Infosys, Capgemini, IBM',
    points: 10,
  },
  {
    id: 36,
    title: 'Successive Salary Increments',
    category: 'APTITUDE',
    sub_topic: 'Percentages',
    difficulty: 'Medium',
    description:
      'An engineer receives a 20% salary raise followed by another 10% raise on the updated salary. What is the net percentage increase?',
    options: ['28%', '30%', '32%', '34%'],
    correct_option_index: 2,
    solution_explanation:
      'Multiplier = 1.20 * 1.10 = 1.32.\nNet percentage increase = (1.32 - 1) * 100 = 32%.',
    company_tags: 'Deloitte, Accenture, TCS',
    points: 15,
  },
  {
    id: 10,
    title: 'Probability of Drawing a Face Card',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Easy',
    description:
      'What is the probability of drawing a face card (Jack, Queen, or King) from a standard deck of 52 cards?',
    options: ['1/13', '2/13', '3/13', '4/13'],
    correct_option_index: 2,
    solution_explanation:
      'A standard 52-card deck has 4 suits with 3 face cards each (4 * 3 = 12 face cards).\nProbability = 12 / 52 = 3/13.',
    company_tags: 'TCS, Wipro, Infosys',
    points: 10,
  },
  {
    id: 37,
    title: 'Sum of Two Fair Dice',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Easy',
    description:
      'Two fair six-sided dice are rolled simultaneously. What is the probability of getting a sum of 7?',
    options: ['1/12', '1/9', '1/6', '5/36'],
    correct_option_index: 2,
    solution_explanation:
      'Total outcomes = 6 * 6 = 36.\nPairs summing to 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pairs.\nProbability = 6 / 36 = 1/6.',
    company_tags: 'Amazon, Google, TCS',
    points: 10,
  },
  {
    id: 38,
    title: 'Drawing Balls Without Replacement',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Medium',
    description:
      'A bag contains 4 red, 5 blue, and 3 green balls. Two balls are drawn at random without replacement. What is the probability that both are red?',
    options: ['1/11', '2/11', '1/12', '4/33'],
    correct_option_index: 0,
    solution_explanation:
      'Total balls = 12.\nP(both red) = (4/12) * (3/11) = 12 / 132 = 1/11.',
    company_tags: 'Amazon, Microsoft, Deloitte',
    points: 15,
  },
  {
    id: 39,
    title: 'Three Fair Coin Tosses',
    category: 'APTITUDE',
    sub_topic: 'Probability',
    difficulty: 'Medium',
    description:
      'Three fair coins are tossed at once. What is the probability of getting at least two heads?',
    options: ['1/4', '3/8', '1/2', '5/8'],
    correct_option_index: 2,
    solution_explanation:
      'Total outcomes = 2^3 = 8.\nOutcomes with at least two heads: HHT, HTH, THH, HHH (4 outcomes).\nProbability = 4 / 8 = 1/2.',
    company_tags: 'Google, Infosys, Wipro',
    points: 15,
  },
  {
    id: 8,
    title: 'Number Series - Multiply and Add',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the given sequence: 4, 9, 19, 39, 79, ?',
    options: ['119', '149', '159', '169'],
    correct_option_index: 2,
    solution_explanation:
      'Each term is 2 * previous + 1:\n4*2+1=9, 9*2+1=19, 19*2+1=39, 39*2+1=79, 79*2+1 = 159.',
    company_tags: 'Amazon, Infosys, Tech Mahindra',
    points: 10,
  },
  {
    id: 11,
    title: 'Number Series - Difference Pattern',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Easy',
    description: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '48'],
    correct_option_index: 1,
    solution_explanation:
      'Consecutive differences are 4, 6, 8, 10 (increasing by 2).\nNext difference is 12, so 30 + 12 = 42.',
    company_tags: 'Cognizant, IBM, Accenture',
    points: 10,
  },
  {
    id: 40,
    title: 'Number Series - Incremental Offset',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Medium',
    description: 'Find the missing term in the series: 3, 7, 16, 35, 74, ?',
    options: ['148', '151', '153', '155'],
    correct_option_index: 2,
    solution_explanation:
      'Rule: term(n) = 2 * term(n-1) + step, where step = 1, 2, 3, 4, 5.\n3*2+1=7, 7*2+2=16, 16*2+3=35, 35*2+4=74, 74*2+5 = 153.',
    company_tags: 'TCS, Infosys, Capgemini',
    points: 15,
  },
  {
    id: 41,
    title: 'Number Series - Double Plus Step',
    category: 'REASONING',
    sub_topic: 'Number Series',
    difficulty: 'Medium',
    description: 'Find the next number in the series: 5, 11, 24, 51, 106, ?',
    options: ['212', '215', '217', '221'],
    correct_option_index: 2,
    solution_explanation:
      'Rule: multiply by 2 and add 1, 2, 3, 4, 5 consecutively.\n5*2+1=11, 11*2+2=24, 24*2+3=51, 51*2+4=106, 106*2+5 = 217.',
    company_tags: 'Accenture, Wipro, HCL',
    points: 15,
  },
  {
    id: 7,
    title: 'Syllogism - Vehicles and Cars',
    category: 'REASONING',
    sub_topic: 'Syllogisms',
    difficulty: 'Medium',
    description:
      'Statements:\n1. All cars are vehicles.\n2. Some vehicles are electric.\n\nConclusions:\nI. Some cars are electric.\nII. Some electric items are vehicles.\n\nWhich of the conclusions logically follow?',
    options: [
      'Only conclusion I follows',
      'Only conclusion II follows',
      'Both I and II follow',
      'Neither follows',
    ],
    correct_option_index: 1,
    solution_explanation:
      'From Statement 2 ("Some vehicles are electric"), conversion gives "Some electric items are vehicles" (Conclusion II).\nNo statement forces an overlap between cars and electric vehicles, so Conclusion I does not follow.',
    company_tags: 'TCS, Mindtree, LTI',
    points: 15,
  },
  {
    id: 42,
    title: 'Syllogism - Transitive Inclusion',
    category: 'REASONING',
    sub_topic: 'Syllogisms',
    difficulty: 'Easy',
    description:
      'Statements:\n1. All laptops are devices.\n2. All devices are electronic.\n\nConclusions:\nI. All laptops are electronic.\nII. Some electronic items are laptops.\n\nWhich conclusions logically follow?',
    options: [
      'Only conclusion I follows',
      'Only conclusion II follows',
      'Both I and II follow',
      'Neither follows',
    ],
    correct_option_index: 2,
    solution_explanation:
      'Since all laptops are devices and all devices are electronic, all laptops are electronic (Conclusion I).\nBy conversion of "All laptops are electronic", "Some electronic items are laptops" also follows (Conclusion II).',
    company_tags: 'Infosys, TCS, Wipro',
    points: 10,
  },
  {
    id: 43,
    title: 'Syllogism - Disjoint Sets and Subsets',
    category: 'REASONING',
    sub_topic: 'Syllogisms',
    difficulty: 'Hard',
    description:
      'Statements:\n1. No pen is a pencil.\n2. All pencils are erasers.\n\nConclusions:\nI. No pen is an eraser.\nII. Some erasers are pencils.\n\nWhich conclusions logically follow?',
    options: [
      'Only conclusion I follows',
      'Only conclusion II follows',
      'Both I and II follow',
      'Neither follows',
    ],
    correct_option_index: 1,
    solution_explanation:
      'From Statement 2 ("All pencils are erasers"), conversion guarantees "Some erasers are pencils" (Conclusion II).\nPens cannot be pencils, but pens may still overlap with erasers outside the pencil subset, so Conclusion I does not necessarily follow.',
    company_tags: 'Cognizant, Deloitte, Amazon',
    points: 20,
  },
  {
    id: 44,
    title: 'Blood Relations - Photograph Puzzle',
    category: 'REASONING',
    sub_topic: 'Blood Relations',
    difficulty: 'Easy',
    description:
      'Pointing to a boy in a photograph, Rohan said, "He is the only son of my grandfather\'s only son." How is the boy in the photograph related to Rohan?',
    options: ['Brother', 'Cousin', 'Rohan himself', 'Uncle'],
    correct_option_index: 2,
    solution_explanation:
      'Rohan\'s grandfather\'s only son is Rohan\'s father.\nThe only son of Rohan\'s father is Rohan himself.',
    company_tags: 'TCS, Infosys, Wipro',
    points: 10,
  },
  {
    id: 45,
    title: 'Blood Relations - Multi-Generation Tree',
    category: 'REASONING',
    sub_topic: 'Blood Relations',
    difficulty: 'Medium',
    description:
      'A is the brother of B. B is the daughter of C. D is the father of C. How is A related to D?',
    options: ['Son', 'Grandson', 'Nephew', 'Brother'],
    correct_option_index: 1,
    solution_explanation:
      'B is C\'s daughter and A is B\'s brother, so A is C\'s son.\nSince D is C\'s father, A is D\'s grandson.',
    company_tags: 'Accenture, Cognizant, IBM',
    points: 15,
  },
  {
    id: 46,
    title: 'Blood Relations - Family Link',
    category: 'REASONING',
    sub_topic: 'Blood Relations',
    difficulty: 'Medium',
    description:
      'P is the mother of Q. Q is the sister of R. R is the father of S. How is P related to S?',
    options: ['Aunt', 'Mother', 'Grandmother', 'Sister'],
    correct_option_index: 2,
    solution_explanation:
      'Q is R\'s sister, so P (Q\'s mother) is also R\'s mother.\nSince R is S\'s father, P is S\'s paternal grandmother.',
    company_tags: 'TCS, Capgemini, Infosys',
    points: 15,
  },
];

module.exports = { APTITUDE_QUESTIONS };
