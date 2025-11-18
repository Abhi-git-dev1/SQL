export const PRODUCTS = [
  {
    id: 'basic-monthly',
    name: 'Cosmic Explorer',
    description: 'Start your SQL journey with basic features',
    priceInCents: 999, // ₹9.99/month
    interval: 'month',
    features: [
      'All learning modules',
      'SQL code editor',
      'Basic quizzes',
      'Progress tracking',
      'Community leaderboard'
    ]
  },
  {
    id: 'pro-monthly',
    name: 'Cosmic Master',
    description: 'Advanced features for serious learners',
    priceInCents: 2499, // ₹24.99/month
    interval: 'month',
    features: [
      'Everything in Explorer',
      'Advanced SQL challenges',
      'Unlimited quiz attempts',
      'Detailed analytics dashboard',
      'Priority support',
      'Custom learning paths',
      'AI-powered hints'
    ]
  },
  {
    id: 'elite-monthly',
    name: 'Cosmic Sage',
    description: 'Full access to all premium features',
    priceInCents: 4999, // ₹49.99/month
    interval: 'month',
    features: [
      'Everything in Master',
      'Real database challenges',
      'Interview preparation',
      '1-on-1 mentoring sessions',
      'Certification programs',
      'Private team workspace',
      'Custom content creation'
    ]
  }
]

export const ONE_TIME_PRODUCTS = [
  {
    id: 'power-pack-1',
    name: 'Cosmic Power Pack',
    description: 'Unlock 10 advanced SQL challenges',
    priceInCents: 499, // ₹4.99
    type: 'one-time',
    features: [
      '10 Advanced SQL Challenges',
      'AI-powered hints included',
      'Permanent access',
      '500 bonus XP',
      'Certificate upon completion'
    ]
  },
  {
    id: 'interview-prep',
    name: 'Interview Mastery Bundle',
    description: 'Prepare for real SQL interviews',
    priceInCents: 999, // ₹9.99
    type: 'one-time',
    features: [
      '25 Interview-style questions',
      'Complete solution walkthrough',
      'Company-specific patterns',
      '1000 bonus XP',
      'Mock interview sessions',
      'Certificate of completion'
    ]
  },
  {
    id: 'lifetime-unlock',
    name: 'Lifetime Premium Access',
    description: 'One-time payment for lifetime access',
    priceInCents: 4999, // ₹49.99
    type: 'one-time',
    features: [
      'All current & future features',
      'Unlimited challenges & quizzes',
      'Priority support',
      '10,000 bonus XP',
      'No recurring payments',
      'Community badge'
    ]
  }
]
