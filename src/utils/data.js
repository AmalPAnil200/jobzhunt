export const initialJobs = [
  {
    id: '1',
    company: 'Google',
    role: 'Frontend Engineer',
    location: 'Mountain View, CA (Remote)',
    link: 'https://careers.google.com',
    salary: '$150k - $180k',
    status: 'Interview',
    appliedDate: '2023-10-15',
    notes: 'First round with hiring manager went well. Next is technical screen.',
  },
  {
    id: '2',
    company: 'Stripe',
    role: 'React Developer',
    location: 'San Francisco, CA',
    link: 'https://stripe.com/jobs',
    salary: '$160k',
    status: 'Applied',
    appliedDate: '2023-10-20',
    notes: 'Referred by John Doe.',
  },
  {
    id: '3',
    company: 'Spotify',
    role: 'Web Engineer',
    location: 'New York, NY',
    link: 'https://spotifyjobs.com',
    salary: '$140k',
    status: 'Wishlist',
    appliedDate: '',
    notes: 'Need to update portfolio before applying.',
  },
  {
    id: '4',
    company: 'Netflix',
    role: 'UI Engineer',
    location: 'Los Gatos, CA',
    link: 'https://jobs.netflix.com',
    salary: '$200k',
    status: 'Offer',
    appliedDate: '2023-09-01',
    notes: 'Offer extended! Deadline to accept is next week.',
  },
  {
    id: '5',
    company: 'Meta',
    role: 'Software Engineer',
    location: 'Menlo Park, CA',
    link: 'https://metacareers.com',
    salary: '$170k',
    status: 'Rejected',
    appliedDate: '2023-08-15',
    notes: 'Rejected after onsite interview.',
  }
];

export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

export const STATUS_COLORS = {
  Wishlist: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  Applied: 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300',
  Interview: 'bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300',
  Offer: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300',
};
