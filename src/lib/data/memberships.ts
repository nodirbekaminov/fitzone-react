export interface MembershipPlan {
  id: string;
  name: string;
  price: number;
  summary: string;
  features: string[];
  featured?: boolean;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    summary: 'A simple way to make training part of your week.',
    features: [
      'Full gym access',
      '2 group classes each week',
      'Getting started session',
    ],
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    price: 49,
    summary: 'More coaching and room to train on your schedule.',
    features: [
      'Anytime gym access',
      'Unlimited group classes',
      'Monthly coach check-in',
    ],
    featured: true,
  },
  {
    id: 'performance',
    name: 'Performance',
    price: 79,
    summary: 'Personal guidance for focused, consistent progress.',
    features: [
      'Everything in Unlimited',
      'Two personal training sessions',
      'Recovery area access',
    ],
  },
];
