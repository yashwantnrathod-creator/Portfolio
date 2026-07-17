export interface Creative {
  id: string;
  name: string;
  type: 'reel' | 'image' | 'video';
  url: string;
  reach: number;
  impressions: number;
  spend: number;
  hookType: string;
  strategy: string;
  performanceNote: string;
}

export interface AgeGenderBreakdown {
  range: string;
  gender: 'Female' | 'Male' | 'Uncategorised';
  percentage: number;
  reach: number;
  costPerResult?: number;
}

export interface MetricTrendPoint {
  date: string;
  spend: number;
  reach: number;
  impressions: number;
}

export interface RawReportRow {
  adName: string;
  spend: number;
  reach: number;
  impressions: number;
  frequency?: number;
  cpc?: number;
  clicks?: number;
  results?: string;
}

export interface RawReportSheet {
  sheetId: string;
  title: string;
  dateRange: string;
  spend: number;
  reach: number;
  impressions: number;
  frequency: number;
  summary: string;
  rows: RawReportRow[];
}

export interface CampaignData {
  id: string;
  name: string;
  accountName: string;
  dateRange: string;
  totalSpend: number;
  currency: string;
  totalReach: number;
  totalImpressions: number;
  frequency: number;
  objective: string;
  resultType: string;
  totalResults: number;
  avgCostPerResult: number;
  summary: string;
  strategyNotes: string[];
  creatives: Creative[];
  demographics: AgeGenderBreakdown[];
  trends: MetricTrendPoint[];
  rawReports?: RawReportSheet[];
}
