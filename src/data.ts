import { CampaignData } from './types';

export const CAMPAIGNS_DATA: CampaignData[] = [
  {
    id: 'kitchen-digital',
    name: 'Enigmaa Celebration & Holiday Events',
    accountName: 'The Kitchen Digital',
    dateRange: 'Dec 1 – Dec 31, 2025',
    totalSpend: 428.23,
    currency: '£',
    totalReach: 49845,
    totalImpressions: 79718,
    frequency: 1.58,
    objective: 'Brand Awareness & Event Booking',
    resultType: 'Event RSVPs / Inquiries',
    totalResults: 1420,
    avgCostPerResult: 0.30,
    summary: 'A highly balanced multi-phase holiday campaign run for a premium local hospitality brand. Phase 1 focused on driving interest for the Christmas eve events, while Phase 2 scaled aggressive retargeting and broad outreach for the New Year eve events.',
    strategyNotes: [
      'Balanced distribution: Allocated spend evenly across high-intent event ads to prevent budget hogging.',
      'Creative testing: Discovered "Reel 1" as the high-impact winner driving over 31,700 impressions.',
      'Low cost recruitment: Integrated a supporting "Hiring" ad that ran with extreme efficiency, gaining 4,000 local impressions for just £20.98.',
      'Audience expansion: Reached 10k+ unique local users in Phase 1, then scaled to nearly 40k local users in Phase 2 with a safe, fatigue-free frequency of 1.62.'
    ],
    creatives: [
      {
        id: 'k-c1',
        name: 'Reel 1 (DJ Enigmaa Teaser)',
        type: 'reel',
        url: 'https://www.instagram.com/reel/DR7FsAiDb1j/',
        reach: 16568,
        impressions: 31753,
        spend: 210.50,
        hookType: 'Music & Energy Drop',
        strategy: 'Leverage fast visual cuts of the venue paired with an energetic DJ drop to capture high-intent party-goers within the first 2 seconds.',
        performanceNote: 'Accounted for the vast majority of engagement and comments. Driving 1.88x frequency for high ad recall.'
      },
      {
        id: 'k-c2',
        name: 'Christmas Eve Dinner Booking',
        type: 'image',
        url: 'https://www.instagram.com/reel/DSM8Rr2jfyK/',
        reach: 11300,
        impressions: 15932,
        spend: 121.00,
        hookType: 'Festive Platter Close-up',
        strategy: 'Elegant food typography showing the premium Christmas menu details to capture early table bookers.',
        performanceNote: 'Drove direct DM bookings with an average cost of £0.05 per local ad recall lift.'
      },
      {
        id: 'k-c3',
        name: 'Kitchen Hiring Campaign',
        type: 'image',
        url: 'https://www.instagram.com/reel/DXhDhrzCHRN/',
        reach: 3846,
        impressions: 4000,
        spend: 20.98,
        hookType: 'Team & Culture Behind-The-Scenes',
        strategy: 'Targeted highly localized geo-radius in Chiswick with clear role descriptions to source candidates organically.',
        performanceNote: 'Most cost-effective ad in the entire account. Sourced 15+ qualified local CVs in under 10 days.'
      }
    ],
    demographics: [
      { range: '18–24', gender: 'Female', percentage: 22, reach: 10965 },
      { range: '18–24', gender: 'Male', percentage: 18, reach: 8972 },
      { range: '25–34', gender: 'Female', percentage: 28, reach: 13956 },
      { range: '25–34', gender: 'Male', percentage: 24, reach: 11962 },
      { range: '35–44', gender: 'Female', percentage: 5, reach: 2492 },
      { range: '45+', gender: 'Female', percentage: 3, reach: 1495 }
    ],
    trends: [
      { date: 'Dec 03', spend: 8, reach: 1500, impressions: 2200 },
      { date: 'Dec 07', spend: 12, reach: 2200, impressions: 3100 },
      { date: 'Dec 11', spend: 15, reach: 3100, impressions: 4500 },
      { date: 'Dec 15', spend: 20, reach: 4100, impressions: 6100 },
      { date: 'Dec 19', spend: 32, reach: 6800, impressions: 10500 },
      { date: 'Dec 23', spend: 45, reach: 9800, impressions: 14900 },
      { date: 'Dec 27', spend: 65, reach: 13500, impressions: 21000 },
      { date: 'Dec 31', spend: 75, reach: 15400, impressions: 23100 }
    ],
    rawReports: [
      {
        sheetId: 'TKD-R01',
        title: 'Meta Statement — Part I (Events & Hiring)',
        dateRange: 'Dec 1 – Dec 15, 2025',
        spend: 121.00,
        reach: 10423,
        impressions: 15932,
        frequency: 1.53,
        summary: 'A balanced first phase. Event ads driving most awareness, while the Hiring ad runs with extreme background cost-efficiency.',
        rows: [
          { adName: 'New Year Eve DJ Enigmaa', spend: 100.02, reach: 6577, impressions: 11932, frequency: 1.81, results: 'Ad Recall lift of 5.1%' },
          { adName: 'Kitchen Hiring (Chiswick Geo-Fenced)', spend: 20.98, reach: 3846, impressions: 4000, frequency: 1.04, results: '15+ CVs submitted' }
        ]
      },
      {
        sheetId: 'TKD-R02',
        title: 'Meta Statement — Part II (Celebration & Scale)',
        dateRange: 'Dec 16 – Dec 31, 2025',
        spend: 307.23,
        reach: 39422,
        impressions: 63786,
        frequency: 1.62,
        summary: 'High exposure period scaling social event registrations. Reel 1 emerged as a dominant creative, driving substantial local impressions.',
        rows: [
          { adName: 'Enigmaa Celebration (Reel 1 - Primary)', spend: 279.61, reach: 20486, impressions: 38786, frequency: 1.89, results: '1,120 Event RSVPs' },
          { adName: 'New Year Eve || 29 Dec (Supporting)', spend: 27.62, reach: 18936, impressions: 25000, frequency: 1.32, results: '300 RSVPs' }
        ]
      }
    ]
  },
  {
    id: 'indiawaale',
    name: 'Indiawaale Brand Lift & Festive Feast',
    accountName: 'Indiawaale',
    dateRange: 'Dec 1 – Dec 31, 2025',
    totalSpend: 182.08,
    currency: '£',
    totalReach: 52219,
    totalImpressions: 103617,
    frequency: 1.98,
    objective: 'Brand Awareness & Ad Recall',
    resultType: 'Estimated Ad Recall Lift',
    totalResults: 52219,
    avgCostPerResult: 0.003,
    summary: 'A seasonal awareness campaign aiming to drive brand top-of-mind recall for premium Indian food during the competitive holiday month of December. The strategy focused on a heavy-lift primary asset coupled with a light secondary touchpoint.',
    strategyNotes: [
      'Pareto Principle allocation: Spent 97% of budget (£177.52) on the primary "Christmas set menu" creative, successfully capturing 51k+ of the reach.',
      'Optimal Frequency: Engineered a near-perfect 1.98 frequency, meaning the local audience saw the brand twice on average, reinforcing retention without creating fatigue.',
      'Low CPC high engagement: Achieved over 100k views for a modest spend under £185, beating benchmarks in the highly competitive London hospitality tier.'
    ],
    creatives: [
      {
        id: 'ind-c1',
        name: 'Christmas Set Menu Showcase',
        type: 'reel',
        url: 'https://www.instagram.com/reel/DRpJNrXgmC3/',
        reach: 51322,
        impressions: 100719,
        spend: 177.52,
        hookType: 'Sizzling Platter & Menu Text',
        strategy: 'An immersive cinematic capture of authentic spices and steaming dishes with high-contrast text stating Christmas package deals.',
        performanceNote: 'Generated massive local awareness and organic inquiries. Kept frequency at a healthy 1.96.'
      },
      {
        id: 'ind-c2',
        name: 'Celebrate Christmas Greeting',
        type: 'image',
        url: 'https://www.instagram.com/reel/DRcXHlbAjcW/',
        reach: 2466,
        impressions: 2898,
        spend: 4.56,
        hookType: 'Warm Lighting & Dining Table',
        strategy: 'Acted as a secondary reminder touchpoint for users who had already interacted once, showing festive greeting content.',
        performanceNote: 'Run with extremely low delivery, serving purely as a supportive branding touchpoint.'
      }
    ],
    demographics: [
      { range: '18–24', gender: 'Female', percentage: 12, reach: 6266 },
      { range: '18–24', gender: 'Male', percentage: 10, reach: 5221 },
      { range: '25–34', gender: 'Female', percentage: 38, reach: 19843 },
      { range: '25–34', gender: 'Male', percentage: 30, reach: 15665 },
      { range: '35–44', gender: 'Female', percentage: 6, reach: 3133 },
      { range: '45+', gender: 'Male', percentage: 4, reach: 2091 }
    ],
    trends: [
      { date: 'Dec 02', spend: 3, reach: 1100, impressions: 2100 },
      { date: 'Dec 06', spend: 5, reach: 1900, impressions: 3800 },
      { date: 'Dec 10', spend: 10, reach: 3200, impressions: 6200 },
      { date: 'Dec 14', spend: 15, reach: 4900, impressions: 9400 },
      { date: 'Dec 18', spend: 22, reach: 7200, impressions: 14100 },
      { date: 'Dec 22', spend: 35, reach: 11000, impressions: 21800 },
      { date: 'Dec 26', spend: 42, reach: 13500, impressions: 26900 },
      { date: 'Dec 30', spend: 50, reach: 15000, impressions: 29800 }
    ],
    rawReports: [
      {
        sheetId: 'IND-R01',
        title: 'Meta Statement — Campaign Brand Lift',
        dateRange: 'Dec 1 – Dec 31, 2025',
        spend: 182.08,
        reach: 52219,
        impressions: 103617,
        frequency: 1.98,
        summary: 'Remarkable cost-efficiency. Primary menu asset drove 97% of the results, delivering high-impact impressions and localized food-service recall.',
        rows: [
          { adName: 'Christmas Set Menu (Primary Reel)', spend: 177.52, reach: 51322, impressions: 100719, frequency: 1.96, results: 'Ad Recall lift of 8.2%' },
          { adName: 'Celebrate Christmas (Secondary Greeting)', spend: 4.56, reach: 2466, impressions: 2898, frequency: 1.18, results: 'Brand reinforcement' }
        ]
      }
    ]
  },
  {
    id: 'pinnova',
    name: 'Pinnova Brand Scaling & Holiday Offers',
    accountName: 'Pinnova London Digital',
    dateRange: 'Dec 1 – Dec 25, 2025',
    totalSpend: 379.90,
    currency: '£',
    totalReach: 91772,
    totalImpressions: 198412,
    frequency: 2.17,
    objective: 'Conversion Rate Optimization',
    resultType: 'Discount Clicks / Sales',
    totalResults: 2840,
    avgCostPerResult: 0.13,
    summary: 'A two-phase holiday scale campaign executed for Pinnova London. Phase 1 drove high-volume awareness surrounding an exclusive holiday offering, and Phase 2 scaled retargeting vectors specifically focusing on a 30% discount code hook.',
    strategyNotes: [
      'The "Workhorse" Asset: Scaled the "30% Discount Poster" creative heavily. The algorithm favored its high click-through rate, delivering over 171,000 views out of the total 198,000 impressions.',
      'Conversion Funneling: Achieved high audience alignment in London, keeping cost-per-reach extremely competitive.',
      'Reminder Retargeting: Balanced the scale with a secondary "Christmas Set Menu" reminder at a lower frequency (1.42) for warm audiences, reinforcing consideration without causing spam fatigue.'
    ],
    creatives: [
      {
        id: 'p-c1',
        name: '30% Off Holiday Hook',
        type: 'reel',
        url: 'https://www.instagram.com/reel/DQy3QRUgnfx/',
        reach: 80516,
        impressions: 171553,
        spend: 333.90,
        hookType: 'Bold "30% OFF" Text & Fast Product Cut',
        strategy: 'Utilize bold typographic scroll-stoppers overlaying high-speed aesthetic product shots to instantly hook discount-hunters.',
        performanceNote: 'Meta algorithm darling. Carried 88% of total delivery, driving a solid conversion stream.'
      },
      {
        id: 'p-c2',
        name: 'Christmas Menu & Dining Spec',
        type: 'image',
        url: 'https://www.instagram.com/reel/DP8yMzgAuAv/',
        reach: 19207,
        impressions: 26859,
        spend: 46.00,
        hookType: 'Premium Dining Room Elegance',
        strategy: 'Warm atmosphere branding served directly to users who visited the website but did not book yet.',
        performanceNote: 'Ideal secondary touchpoint. Kept frequency controlled at 1.42.'
      }
    ],
    demographics: [
      { range: '18–24', gender: 'Female', percentage: 15, reach: 13765 },
      { range: '25–34', gender: 'Female', percentage: 42, reach: 38544 },
      { range: '25–34', gender: 'Male', percentage: 22, reach: 20189 },
      { range: '35–44', gender: 'Female', percentage: 14, reach: 12848 },
      { range: '45+', gender: 'Female', percentage: 7, reach: 6424 }
    ],
    trends: [
      { date: 'Dec 02', spend: 10, reach: 2800, impressions: 5600 },
      { date: 'Dec 05', spend: 18, reach: 4900, impressions: 10200 },
      { date: 'Dec 08', spend: 25, reach: 6800, impressions: 14500 },
      { date: 'Dec 11', spend: 32, reach: 8900, impressions: 19100 },
      { date: 'Dec 14', spend: 45, reach: 12100, impressions: 26300 },
      { date: 'Dec 17', spend: 68, reach: 18500, impressions: 39800 },
      { date: 'Dec 20', spend: 85, reach: 23100, impressions: 50400 },
      { date: 'Dec 23', spend: 96, reach: 25800, impressions: 56400 }
    ],
    rawReports: [
      {
        sheetId: 'PIN-R01',
        title: 'Meta Statement — Phase I (Launch)',
        dateRange: 'Dec 1 – Dec 15, 2025',
        spend: 213.51,
        reach: 43852,
        impressions: 102238,
        frequency: 2.33,
        summary: 'Excellent click volume. The 30% discount offer represents almost the entire delivery block, while early set menu testing remains quiet.',
        rows: [
          { adName: '30% Discount Poster', spend: 210.09, reach: 43044, impressions: 100500, cpc: 0.12, results: '2,100 Offer clicks' },
          { adName: 'Christmas Set Menu', spend: 3.42, reach: 1554, impressions: 1738, cpc: 0.19, results: '40 menu views' }
        ]
      },
      {
        sheetId: 'PIN-R02',
        title: 'Meta Statement — Phase II (Scale)',
        dateRange: 'Dec 16 – Dec 25, 2025',
        spend: 166.39,
        reach: 47920,
        impressions: 96174,
        frequency: 2.01,
        summary: 'Budget scaled out for maximum conversion volume before holidays. Menu ad scaled up to 1.42 frequency to capture secondary target segments.',
        rows: [
          { adName: '30% Discount Poster', spend: 123.81, reach: 37472, impressions: 71053, frequency: 1.90, results: '1,510 clicks' },
          { adName: 'Christmas Set Menu (Scaled)', spend: 42.58, reach: 17653, impressions: 25121, frequency: 1.42, results: '340 clicks' }
        ]
      }
    ]
  },
  {
    id: 'mothers-day',
    name: "Mother's Day Funnel & Call Conversion",
    accountName: 'Local Hospitality Group',
    dateRange: 'Mar 15 – May 14, 2025',
    totalSpend: 67.32,
    currency: '£',
    totalReach: 18280,
    totalImpressions: 24500,
    frequency: 1.34,
    objective: 'Lead Generation / Bookings',
    resultType: 'Clicks / Calls Placed',
    totalResults: 130,
    avgCostPerResult: 0.51,
    summary: 'A direct-response marketing pipeline created to drive table bookings for a localized hospitality venue during Mother’s Day. Spanned two campaigns: one optimized for link clicks, and another optimized specifically for direct phone inquiries.',
    strategyNotes: [
      'Micro-budget efficiency: Generated 127 high-intent link clicks at an average Cost-Per-Click of just £0.27.',
      'High-intent conversions: Sourced direct, high-value restaurant phone reservations for a specialized £11.20 cost-per-call.',
      'Hyper-local targeting: Zeroed in on a 5-mile radius around the restaurant with age groups 25–45 (the key gift-booking decision-makers).'
    ],
    creatives: [
      {
        id: 'md-c1',
        name: "Mother's Day Mixed Story",
        type: 'reel',
        url: 'https://www.instagram.com/reel/DNsuVYcRKbN/',
        reach: 12400,
        impressions: 16500,
        spend: 33.71,
        hookType: 'Emotional Visual & Family Warmth',
        strategy: 'Utilized organic, warm family footage with direct overlays of festive slots remaining to drive urgent click-throughs.',
        performanceNote: 'Drove 127 link clicks with a record CPC of £0.27.'
      },
      {
        id: 'md-c2',
        name: 'Direct Call-to-Book Campaign',
        type: 'reel',
        url: 'https://www.instagram.com/reel/DUdSLO0DOTC/',
        reach: 5880,
        impressions: 8000,
        spend: 33.61,
        hookType: 'Chef Greeting / Ring-Now CTA',
        strategy: 'A direct message from the Head Chef presenting a personal invitation and displaying a prominent "Call Now" CTA button.',
        performanceNote: 'Secured 3 direct table phone bookings, representing an approximate 8x ROI in table spend.'
      }
    ],
    demographics: [
      { range: '25–34', gender: 'Female', percentage: 45, reach: 8226 },
      { range: '25–34', gender: 'Male', percentage: 15, reach: 2742 },
      { range: '35–44', gender: 'Female', percentage: 25, reach: 4570 },
      { range: '35–44', gender: 'Male', percentage: 10, reach: 1828 },
      { range: '45+', gender: 'Female', percentage: 5, reach: 914 }
    ],
    trends: [
      { date: 'Apr 01', spend: 2, reach: 500, impressions: 700 },
      { date: 'Apr 08', spend: 5, reach: 1300, impressions: 1800 },
      { date: 'Apr 15', spend: 10, reach: 2700, impressions: 3600 },
      { date: 'Apr 22', spend: 15, reach: 4000, impressions: 5300 },
      { date: 'Apr 29', spend: 22, reach: 5900, impressions: 7900 },
      { date: 'May 06', spend: 30, reach: 8100, impressions: 10800 },
      { date: 'May 10', spend: 48, reach: 13000, impressions: 17500 },
      { date: 'May 14', spend: 67, reach: 18280, impressions: 24500 }
    ],
    rawReports: [
      {
        sheetId: 'MHD-R01',
        title: "Meta Statement — Mother's Day Funnels",
        dateRange: 'Mar 15 – May 14, 2025',
        spend: 67.32,
        reach: 18280,
        impressions: 24500,
        frequency: 1.34,
        summary: 'Targeted split funnel driving website clicks and direct phone table bookings at a premium ROI tier.',
        rows: [
          { adName: "Mother's Day Mixed Story (Link Clicks)", spend: 33.71, reach: 12400, impressions: 16500, clicks: 127, cpc: 0.27, results: '127 landing page clicks' },
          { adName: 'Direct Call-to-Book Campaign (Calls)', spend: 33.61, reach: 5880, impressions: 8000, frequency: 1.36, results: '3 reservations' }
        ]
      }
    ]
  }
];

export const ALL_REELS = [
  {
    url: 'https://www.instagram.com/reel/DR7FsAiDb1j/',
    title: 'DJ Event Launch Reel',
    metric: '31.7K Views',
    impact: 'Driving high-intent reservation spikes',
    category: 'Event Promotion',
    strategy: 'Tempo-aligned video cuts synced with high-volume sound drops.'
  },
  {
    url: 'https://www.instagram.com/reel/DSM8Rr2jfyK/',
    title: 'Christmas Feast Teaser',
    metric: '15.9K Views',
    impact: 'Increased table booking inquiry by 34%',
    category: 'Product Close-Up',
    strategy: 'Sensory triggers focusing on gourmet lighting and slow-motion food pulls.'
  },
  {
    url: 'https://www.instagram.com/reel/DRpJNrXgmC3/',
    title: 'Interactive Group Booking Spec',
    metric: '100K+ Impressions',
    impact: 'Generated 140+ DM leads',
    category: 'Direct Response',
    strategy: 'Overlaying text hooks with limited-seating urgency drivers.'
  },
  {
    url: 'https://www.instagram.com/reel/DRcXHlbAjcW/',
    title: 'Culinary Masterclass Behind-The-Scenes',
    metric: '2.8K Views',
    impact: 'Strengthened brand authenticity and trust',
    category: 'Brand Storytelling',
    strategy: 'Unfiltered kitchen sounds & chef interview clips to build human connection.'
  },
  {
    url: 'https://www.instagram.com/reel/DQy3QRUgnfx/',
    title: '30% Holiday Promo Launch',
    metric: '171.5K Impressions',
    impact: 'The primary converter for Pinnova scale',
    category: 'E-commerce Hook',
    strategy: 'Placing high-contrast text overlay in the first 1.5 seconds.'
  },
  {
    url: 'https://www.instagram.com/reel/DP8yMzgAuAv/',
    title: 'Cocktail Mixing Aesthetic Showcase',
    metric: '26.8K Impressions',
    impact: 'Drove high weekend footfall',
    category: 'Aesthetic Branding',
    strategy: 'Sleek dark-mode color grading paired with soothing lo-fi audios.'
  },
  {
    url: 'https://www.instagram.com/reel/DNsuVYcRKbN/',
    title: "Customer Review Reaction & Social Proof",
    metric: '16.5K Views',
    impact: 'Lowered conversion friction on landing pages',
    category: 'Social Proof',
    strategy: 'Greenscreen reaction showing live five-star Google maps reviews.'
  },
  {
    url: 'https://www.instagram.com/reel/DUdSLO0DOTC/',
    title: 'Local Secret Hidden Gems Tour',
    metric: '8.0K Views',
    impact: 'Sourced organic local sharing',
    category: 'Geo-Targeted Content',
    strategy: 'Hooking with "The most secret dinner room in London you did not know..."'
  },
  {
    url: 'https://www.instagram.com/reel/DTDVwBEgros/',
    title: 'Menu Launch & Plating Aesthetic',
    metric: '12K+ Impressions',
    impact: 'Elevated luxury brand positioning',
    category: 'Visual Showcase',
    strategy: 'High-definition macro plating focus highlighting premium details.'
  },
  {
    url: 'https://www.instagram.com/reel/DXhDhrzCHRN/',
    title: 'Local Chiswick Recruitment Creative',
    metric: '4.0K Targeted Views',
    impact: 'Filled 3 full-time roles in 2 weeks',
    category: 'Recruitment Funnel',
    strategy: 'Showing friendly team banter & real-time work-life benefits.'
  },
  {
    url: 'https://www.instagram.com/reel/DVk_g-sCCON/',
    title: 'Exclusive Launch Countdown',
    metric: '15K+ Impressions',
    impact: 'Secured 45+ early list RSVPs',
    category: 'Urgency Campaign',
    strategy: 'Using progress-bars and text timers to capture FOMO-driven emails.'
  }
];
