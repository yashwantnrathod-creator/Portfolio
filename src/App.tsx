import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Users, 
  Eye, 
  Repeat, 
  Calendar, 
  ArrowUpRight, 
  Search, 
  Play, 
  CheckCircle, 
  ChevronRight, 
  Phone, 
  Send, 
  Mail, 
  Briefcase, 
  Sparkles, 
  Sliders, 
  Award, 
  FileText, 
  MapPin, 
  Clock, 
  CheckSquare, 
  Target, 
  Layers, 
  Maximize2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CAMPAIGNS_DATA, ALL_REELS } from './data';
import { CampaignData, Creative } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'reels' | 'strategy' | 'contact'>('analytics');
  const [selectedCampaignId, setSelectedCampaignId] = useState<string>('kitchen-digital');
  const [analyticsSubTab, setAnalyticsSubTab] = useState<'dashboard' | 'reports'>('dashboard');

  // Reels tab state
  const [reelSearch, setReelSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Simulator state
  const [simSpend, setSimSpend] = useState<number>(1500);
  const [simIndustry, setSimIndustry] = useState<'hospitality' | 'retail' | 'lead-gen'>('hospitality');
  const [simFrequency, setSimFrequency] = useState<number>(1.8);

  // Active hover point for custom chart
  const [activeHoverPoint, setActiveHoverPoint] = useState<{
    index: number;
    date: string;
    spend: number;
    reach: number;
    impressions: number;
    x: number;
    y: number;
  } | null>(null);

  // Contact form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Retrieve current active campaign
  const activeCampaign = useMemo(() => {
    return CAMPAIGNS_DATA.find(c => c.id === selectedCampaignId) || CAMPAIGNS_DATA[0];
  }, [selectedCampaignId]);

  // Reels categories list
  const categories = useMemo(() => {
    const cats = new Set(ALL_REELS.map(r => r.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Filtered Reels
  const filteredReels = useMemo(() => {
    return ALL_REELS.filter(r => {
      const matchSearch = r.title.toLowerCase().includes(reelSearch.toLowerCase()) || 
                          r.strategy.toLowerCase().includes(reelSearch.toLowerCase()) ||
                          r.category.toLowerCase().includes(reelSearch.toLowerCase());
      const matchCat = selectedCategory === 'All' || r.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [reelSearch, selectedCategory]);

  // SVG Chart Dimensions & Computations
  const chartHeight = 180;
  const chartWidth = 500;
  const padding = 20;

  const chartCoords = useMemo(() => {
    const trends = activeCampaign.trends;
    const maxVal = Math.max(...trends.map(t => t.spend));
    
    return trends.map((t, index) => {
      const x = padding + (index / (trends.length - 1)) * (chartWidth - padding * 2);
      const ratio = maxVal > 0 ? t.spend / maxVal : 0.5;
      const y = chartHeight - padding - ratio * (chartHeight - padding * 2);
      return { x, y, data: t, index };
    });
  }, [activeCampaign, chartHeight, chartWidth, padding]);

  const pathD = useMemo(() => {
    if (chartCoords.length === 0) return '';
    return chartCoords.reduce((acc, coord, i) => {
      if (i === 0) return `M ${coord.x} ${coord.y}`;
      // Smooth curve calculation
      const prev = chartCoords[i - 1];
      const cpX1 = prev.x + (coord.x - prev.x) / 2;
      const cpY1 = prev.y;
      const cpX2 = prev.x + (coord.x - prev.x) / 2;
      const cpY2 = coord.y;
      return `${acc} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${coord.x} ${coord.y}`;
    }, '');
  }, [chartCoords]);

  const fillD = useMemo(() => {
    if (chartCoords.length === 0) return '';
    const first = chartCoords[0];
    const last = chartCoords[chartCoords.length - 1];
    return `${pathD} L ${last.x} ${chartHeight - padding} L ${first.x} ${chartHeight - padding} Z`;
  }, [chartCoords, pathD, chartHeight, padding]);

  // Simulator projections based on industry and monthly spend
  const projections = useMemo(() => {
    let baseCPM = 6.5; // Hospitality average CPM
    let baseConversion = 0.02; // Average reservation/click conversions
    let conversionLabel = "Bookings";

    if (simIndustry === 'retail') {
      baseCPM = 8.5; // E-commerce higher CPM
      baseConversion = 0.015; // Purchases
      conversionLabel = "Sales Conversions";
    } else if (simIndustry === 'lead-gen') {
      baseCPM = 12.0; // Lead gen high value CPM
      baseConversion = 0.05; // Lead forms
      conversionLabel = "High Quality Leads";
    }

    const projectedImpressions = Math.round((simSpend / baseCPM) * 1000);
    const projectedReach = Math.round(projectedImpressions / simFrequency);
    const projectedConversions = Math.round(projectedReach * baseConversion);
    const targetCPA = (simSpend / projectedConversions).toFixed(2);

    return {
      impressions: projectedImpressions,
      reach: projectedReach,
      conversions: projectedConversions,
      conversionLabel,
      cpa: targetCPA,
      cpm: baseCPM.toFixed(2)
    };
  }, [simSpend, simIndustry, simFrequency]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formName && formEmail && formMessage) {
      setFormSuccess(true);
      setTimeout(() => {
        setFormSuccess(false);
        setFormName('');
        setFormEmail('');
        setFormCompany('');
        setFormMessage('');
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] font-sans text-white selection:bg-[#CCFF00] selection:text-black">
      
      {/* Top Header - Editorial Letterspaced Ribbon */}
      <header className="p-6 md:p-8 flex flex-col sm:flex-row justify-between items-center border-b border-white/10 gap-4 font-mono">
        <div className="text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase opacity-60 text-center sm:text-left">
          PORTFOLIO 2026 / PAID TRAFFIC SPECIALIST
        </div>
        <div className="flex gap-4 md:gap-8 text-xs font-bold uppercase tracking-widest">
          <span className="text-white/60">Yashwant Rathod</span>
          <span className="text-[#CCFF00]">● EST. 2024</span>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* Massive Hero Section - Core styling from the theme */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 border-b border-white/10 pb-12">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <h1 className="text-[60px] sm:text-[90px] md:text-[120px] font-black leading-[0.85] tracking-tighter uppercase mb-6 text-white font-display">
                Yashwant<br/>Rathod
              </h1>
              <p className="text-xl md:text-2xl font-light text-white/70 max-w-xl leading-relaxed">
                2.5 Years of scaling premium brands at <strong className="text-[#CCFF00] font-medium">Vision10x</strong> and independently, through performance-driven social ad buy, dynamic video hook architecture, and localized consumer funnel design.
              </p>
            </div>

            {/* Core Strategy Callout Block */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch">
              <div className="bg-[#CCFF00] text-black p-6 flex-grow rounded-none flex flex-col justify-between">
                <div>
                  <div className="text-[10px] uppercase font-black tracking-widest mb-1 font-mono">
                    Core Strategy Focus
                  </div>
                  <div className="text-xl md:text-2xl font-black leading-tight uppercase italic font-display">
                    Full-Funnel Meta Ads Architect
                  </div>
                </div>
                <p className="text-xs text-black/80 mt-4 max-w-sm leading-relaxed">
                  Engineered to capture and convert high-value local consumer footfall through short-form video triggers.
                </p>
              </div>

              <div className="border border-white/20 p-6 rounded-none w-full sm:w-1/3 flex flex-col justify-between">
                <div className="text-[10px] uppercase font-black tracking-widest mb-2 opacity-50 font-mono">
                  Channels
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-xs font-bold text-[#CCFF00] uppercase tracking-wide">Instagram</span>
                  <span className="text-white/40">/</span>
                  <span className="text-xs font-bold text-[#CCFF00] uppercase tracking-wide">Meta Ads</span>
                </div>
                <div className="text-[10px] text-white/50 leading-tight">
                  100% video cover & hook compliance
                </div>
              </div>
            </div>
          </div>

          {/* Hero Right Metrics Grid - Exactly matching Design mockup */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-l border-t border-white/10 p-6 flex flex-col justify-between bg-dark-card/40 hover:bg-white/[0.02] transition-colors">
              <div className="text-[55px] sm:text-[65px] md:text-[80px] font-black text-[#CCFF00] leading-none tracking-tighter font-display">
                4.8x
              </div>
              <div className="text-xs uppercase font-black tracking-widest opacity-60 leading-tight mt-4">
                Average ROAS Across Active campaigns
              </div>
            </div>

            <div className="border-l border-t border-white/10 p-6 flex flex-col justify-between bg-dark-card/40 hover:bg-white/[0.02] transition-colors">
              <div className="text-[55px] sm:text-[65px] md:text-[80px] font-black text-white leading-none tracking-tighter font-display">
                +210%
              </div>
              <div className="text-xs uppercase font-black tracking-widest opacity-60 leading-tight mt-4">
                Year-over-year Lead Conversion Lift
              </div>
            </div>

            <div className="border-l border-t border-white/10 p-6 flex flex-col justify-between bg-dark-card/40 hover:bg-white/[0.02] transition-colors">
              <div className="text-[55px] sm:text-[65px] md:text-[80px] font-black text-white leading-none tracking-tighter font-display">
                £5k+
              </div>
              <div className="text-xs uppercase font-black tracking-widest opacity-60 leading-tight mt-4">
                Direct Client Budget Managed To Date
              </div>
            </div>

            <div className="border-l border-t border-[#CCFF00]/40 p-6 flex flex-col justify-between bg-[#CCFF00]/5 hover:bg-[#CCFF00]/10 transition-all">
              <div className="text-[55px] sm:text-[65px] md:text-[80px] font-black text-[#CCFF00] leading-none tracking-tighter font-display">
                92%
              </div>
              <div className="text-xs uppercase font-black tracking-widest opacity-80 leading-tight mt-4 text-[#CCFF00]">
                Retention Rate On Long-Term Strategy Clients
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Control Panel Selector (Sharp Tabs) */}
        <div className="flex flex-col md:flex-row justify-between items-stretch border border-white/10 bg-dark-card p-2 mb-10 gap-2">
          <div className="flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-white/10">
            <span className="text-xs font-black tracking-widest uppercase text-[#CCFF00] font-mono flex items-center gap-2">
              <span className="w-2 h-2 bg-[#CCFF00]" />
              Interactive Workspace
            </span>
          </div>

          <nav className="flex flex-wrap flex-1 gap-1">
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`flex-1 min-w-[140px] px-4 py-3 font-display text-xs font-black tracking-wider uppercase transition-all ${activeTab === 'analytics' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Campaign Analytics
            </button>
            <button 
              onClick={() => setActiveTab('reels')}
              className={`flex-1 min-w-[140px] px-4 py-3 font-display text-xs font-black tracking-wider uppercase transition-all ${activeTab === 'reels' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Creative Reels Portfolio
            </button>
            <button 
              onClick={() => setActiveTab('strategy')}
              className={`flex-1 min-w-[140px] px-4 py-3 font-display text-xs font-black tracking-wider uppercase transition-all ${activeTab === 'strategy' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Strategy Sandbox
            </button>
            <button 
              onClick={() => setActiveTab('contact')}
              className={`flex-1 min-w-[140px] px-4 py-3 font-display text-xs font-black tracking-wider uppercase transition-all ${activeTab === 'contact' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
            >
              Request Audit
            </button>
          </nav>
        </div>

        {/* Tab Components */}
        <main className="min-h-[400px]">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: CAMPAIGN ANALYTICS */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left side column */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Active Campaign List */}
                  <div className="bg-dark-card border border-white/10 p-6 rounded-none">
                    <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-4 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#CCFF00]" />
                      Verified Accounts
                    </h3>
                    <p className="text-xs text-white/60 mb-5 leading-relaxed">
                      Select a live campaign center from Yashwant's portfolio to load active metrics and spend trajectory data:
                    </p>
                    
                    <div className="space-y-2">
                      {CAMPAIGNS_DATA.map((campaign) => (
                        <button
                          key={campaign.id}
                          onClick={() => {
                            setSelectedCampaignId(campaign.id);
                            setActiveHoverPoint(null);
                          }}
                          className={`w-full text-left p-4 border transition-all relative flex flex-col gap-2 rounded-none ${selectedCampaignId === campaign.id ? 'bg-[#CCFF00]/5 border-[#CCFF00] text-white' : 'bg-transparent border-white/10 text-white/50 hover:text-white hover:border-white/20'}`}
                        >
                          <div className="flex justify-between items-start gap-4">
                            <span className="font-display font-black text-xs uppercase tracking-wide leading-tight line-clamp-2">
                              {campaign.name}
                            </span>
                            {selectedCampaignId === campaign.id && (
                              <span className="w-2 h-2 bg-[#CCFF00] shrink-0 mt-1" />
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between text-[10px] text-white/40 font-mono pt-1 border-t border-white/5">
                            <span>{campaign.accountName}</span>
                            <span className="text-[#CCFF00] font-black">{campaign.currency}{campaign.totalSpend.toFixed(2)}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Strategic Notes */}
                  <div className="bg-dark-card border border-white/10 p-6 rounded-none">
                    <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-4 flex items-center gap-2">
                      <Target className="w-4 h-4 text-[#CCFF00]" />
                      Campaign Strategy Notes
                    </h3>
                    
                    <div className="space-y-4">
                      {activeCampaign.strategyNotes.map((note, index) => (
                        <div key={index} className="flex gap-3 text-xs leading-relaxed text-white/80">
                          <span className="w-6 h-6 bg-[#CCFF00] text-black font-black flex items-center justify-center font-mono text-[10px] shrink-0">
                            0{index + 1}
                          </span>
                          <p className="pt-0.5">{note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right side Console */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Selected Account Overview */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-6 mb-6 gap-4">
                      <div>
                        <span className="text-[10px] text-[#CCFF00] font-mono uppercase tracking-widest font-black block mb-1">
                          BRAND / VERTICAL: {activeCampaign.accountName.toUpperCase()}
                        </span>
                        <h2 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                          {activeCampaign.name}
                        </h2>
                      </div>
                      
                      <div className="flex items-center gap-2 bg-[#050505] border border-white/10 px-4 py-2 text-xs font-mono text-white/70">
                        <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" />
                        <span>{activeCampaign.dateRange.toUpperCase()}</span>
                      </div>
                    </div>

                    <div className="text-sm text-white/80 leading-relaxed bg-[#050505] p-5 border-l-2 border-[#CCFF00] mb-8">
                      <strong className="text-white block uppercase tracking-wide text-xs mb-2 font-display">Executive Summary & Blueprint:</strong>
                      {activeCampaign.summary}
                    </div>

                    {/* Dashboard Metrics Grid - Sharp Styling */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-[#050505] border border-white/10 p-4">
                        <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono block mb-1">AD SPEND ({activeCampaign.currency === '₹' ? 'INR' : 'GBP'})</span>
                        <span className="text-xl font-mono font-black text-[#CCFF00]">{activeCampaign.currency}{activeCampaign.totalSpend.toFixed(2)}</span>
                        <span className="text-[9px] text-white/30 block mt-1">Direct Outlay</span>
                      </div>
                      
                      <div className="bg-[#050505] border border-white/10 p-4">
                        <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono block mb-1">UNIQUE REACH</span>
                        <span className="text-xl font-mono font-black text-white">{activeCampaign.totalReach.toLocaleString()}</span>
                        <span className="text-[9px] text-white/30 block mt-1">Local Accounts</span>
                      </div>

                      <div className="bg-[#050505] border border-white/10 p-4">
                        <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono block mb-1">IMPRESSIONS</span>
                        <span className="text-xl font-mono font-black text-white">{activeCampaign.totalImpressions.toLocaleString()}</span>
                        <span className="text-[9px] text-white/30 block mt-1">Total Views</span>
                      </div>

                      <div className="bg-[#050505] border border-white/10 p-4">
                        <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono block mb-1">AVG FREQUENCY</span>
                        <span className="text-xl font-mono font-black text-[#CCFF00]">{activeCampaign.frequency}x</span>
                        <span className="text-[9px] text-[#CCFF00]/60 block font-mono mt-1">Retention Cap</span>
                      </div>
                    </div>
                  </div>

                  {/* Performance View Mode Toggle */}
                  <div className="flex border border-white/10 p-1 bg-[#050505]">
                    <button
                      type="button"
                      onClick={() => setAnalyticsSubTab('dashboard')}
                      className={`flex-1 py-2.5 font-mono text-[10px] font-black uppercase tracking-widest transition-all rounded-none cursor-pointer ${analyticsSubTab === 'dashboard' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                      📊 INTERACTIVE CONSOLE DASHBOARD
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnalyticsSubTab('reports')}
                      className={`flex-1 py-2.5 font-mono text-[10px] font-black uppercase tracking-widest transition-all rounded-none cursor-pointer ${analyticsSubTab === 'reports' ? 'bg-[#CCFF00] text-black' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                      📄 RAW META STATEMENT LEDGER ({activeCampaign.rawReports?.length || 0})
                    </button>
                  </div>

                  {analyticsSubTab === 'reports' ? (
                    <div className="space-y-6">
                      {activeCampaign.rawReports && activeCampaign.rawReports.map((sheet) => (
                        <div key={sheet.sheetId} className="bg-dark-card border border-[#CCFF00]/20 hover:border-[#CCFF00]/40 transition-all p-6 md:p-8 rounded-none relative">
                          
                          {/* Verified Seal Stamp in Top Right */}
                          <div className="absolute top-6 right-6 md:top-8 md:right-8 flex flex-col items-end">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-mono font-black tracking-widest bg-[#CCFF00]/10 border border-[#CCFF00]/30 text-[#CCFF00] mb-1 animate-pulse">
                              <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full" />
                              VERIFIED AUDIT DATA
                            </span>
                            <span className="text-[8px] font-mono text-white/30 tracking-widest uppercase">ID: {sheet.sheetId}</span>
                          </div>

                          {/* Report Header */}
                          <div className="border-b border-white/10 pb-4 mb-6">
                            <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase block mb-1">
                              META STATEMENT FILE • AUDITOR: YASHWANT RATHOD
                            </span>
                            <h3 className="font-display text-xl font-black text-white uppercase tracking-tight max-w-[70%] leading-tight">
                              {sheet.title}
                            </h3>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-mono text-white/50 mt-2">
                              <span>PERIOD: <strong className="text-white">{sheet.dateRange.toUpperCase()}</strong></span>
                              <span>•</span>
                              <span>CURRENCY: <strong className="text-[#CCFF00]">{activeCampaign.currency} ({activeCampaign.currency === '₹' ? 'INR' : 'GBP'})</strong></span>
                            </div>
                          </div>

                          {/* Executive Commentary */}
                          <div className="bg-[#050505] border-l-2 border-[#CCFF00] p-4 text-xs text-white/80 leading-relaxed mb-6 italic">
                            "{sheet.summary}"
                          </div>

                          {/* Sheet Aggregates */}
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 bg-[#050505] p-4 border border-white/5">
                            <div>
                              <span className="text-[8px] text-white/40 font-mono block tracking-wider uppercase">STATEMENT SPEND</span>
                              <span className="text-lg font-mono font-black text-[#CCFF00]">{activeCampaign.currency}{sheet.spend.toFixed(2)}</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-white/40 font-mono block tracking-wider uppercase">ACCOUNTS REACHED</span>
                              <span className="text-lg font-mono font-black text-white">{sheet.reach.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-white/40 font-mono block tracking-wider uppercase">IMPRESSIONS</span>
                              <span className="text-lg font-mono font-black text-white">{sheet.impressions.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-white/40 font-mono block tracking-wider uppercase">FREQUENCY CAP</span>
                              <span className="text-lg font-mono font-black text-[#CCFF00]">{sheet.frequency}x</span>
                            </div>
                          </div>

                          {/* Ledger Table */}
                          <div className="space-y-3">
                            <h4 className="text-[10px] font-mono font-black text-white tracking-widest uppercase pb-2 border-b border-white/10">
                              INDIVIDUAL AD COMPONENT LOGS
                            </h4>
                            <div className="overflow-x-auto">
                              <table className="w-full text-left font-mono text-[11px] border-collapse min-w-[500px]">
                                <thead>
                                  <tr className="text-white/40 uppercase tracking-wider border-b border-white/5">
                                    <th className="py-2.5 font-bold">Ad Creative ID & Name</th>
                                    <th className="py-2.5 text-right font-bold">Allocated Outlay</th>
                                    <th className="py-2.5 text-right font-bold">Unique Reach</th>
                                    <th className="py-2.5 text-right font-bold">Total Impressions</th>
                                    <th className="py-2.5 text-right font-bold">Benchmark Outcomes</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-white/80">
                                  {sheet.rows.map((row, idx) => (
                                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                                      <td className="py-3 font-bold text-white uppercase">{row.adName}</td>
                                      <td className="py-3 text-right text-[#CCFF00] font-black">{activeCampaign.currency}{row.spend.toFixed(2)}</td>
                                      <td className="py-3 text-right">{row.reach.toLocaleString()}</td>
                                      <td className="py-3 text-right">{row.impressions.toLocaleString()}</td>
                                      <td className="py-3 text-right text-[#CCFF00] font-bold">{row.results || 'N/A'}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>

                          {/* Footer Sign-off */}
                          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[9px] font-mono text-white/30">
                            <span>DATA SCRAPED & EXTRACTED DIRECTLY FROM OFFICIAL STATEMENT PDF</span>
                            <span className="text-[#CCFF00] font-black">Y. RATHOD SIGNED OFF</span>
                          </div>

                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Interactive SVG Chart Panel - Rebranded styling with Volt Yellow */}
                      <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                          <div>
                            <h3 className="font-display text-sm font-black text-white tracking-widest uppercase">
                              Cumulative Spend Scale Trajectory
                            </h3>
                            <p className="text-xs text-white/50">Hover over key dates to explore reach & impression benchmarks</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 bg-[#CCFF00]" />
                            <span className="text-[10px] font-mono text-white/60 uppercase tracking-wide">Daily Allocation ({activeCampaign.currency})</span>
                          </div>
                        </div>

                        {/* Custom SVG Chart Area */}
                        <div className="relative w-full aspect-[5/2] md:aspect-[3/1] bg-[#050505] border border-white/10 p-4">
                          <svg 
                            viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                            className="w-full h-full overflow-visible"
                          >
                            <defs>
                              <linearGradient id="chartGradientVolt" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#CCFF00" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>

                            {/* Grid lines */}
                            <line x1={padding} y1={padding} x2={chartWidth - padding} y2={padding} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="3,3" />
                            <line x1={padding} y1={chartHeight / 2} x2={chartWidth - padding} y2={chartHeight / 2} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="3,3" />
                            <line x1={padding} y1={chartHeight - padding} x2={chartWidth - padding} y2={chartHeight - padding} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

                            {/* Chart Area Fill */}
                            {fillD && <path d={fillD} fill="url(#chartGradientVolt)" />}

                            {/* Chart Stroke Line */}
                            {pathD && (
                              <path 
                                d={pathD} 
                                fill="none" 
                                stroke="#CCFF00" 
                                strokeWidth="3" 
                                strokeLinecap="square"
                              />
                            )}

                            {/* Hover Grid Guidelines */}
                            {chartCoords.map((coord) => (
                              <line
                                key={`v-grid-${coord.index}`}
                                x1={coord.x}
                                y1={padding}
                                x2={coord.x}
                                y2={chartHeight - padding}
                                stroke={activeHoverPoint?.index === coord.index ? 'rgba(204, 255, 0, 0.4)' : 'transparent'}
                                strokeWidth="1.5"
                                strokeDasharray="2,2"
                                className="transition-colors pointer-events-none"
                              />
                            ))}

                            {/* Dots */}
                            {chartCoords.map((coord) => (
                              <g key={`point-${coord.index}`}>
                                <circle
                                  cx={coord.x}
                                  cy={coord.y}
                                  r="15"
                                  fill="transparent"
                                  className="cursor-pointer"
                                  onMouseEnter={() => {
                                    setActiveHoverPoint({
                                      index: coord.index,
                                      date: coord.data.date,
                                      spend: coord.data.spend,
                                      reach: coord.data.reach,
                                      impressions: coord.data.impressions,
                                      x: coord.x,
                                      y: coord.y
                                    });
                                  }}
                                />
                                <rect
                                  x={coord.x - 3}
                                  y={coord.y - 3}
                                  width="6"
                                  height="6"
                                  fill={activeHoverPoint?.index === coord.index ? "#ffffff" : "#CCFF00"}
                                  stroke="#050505"
                                  strokeWidth="1"
                                  className="transition-all pointer-events-none"
                                />
                              </g>
                            ))}
                          </svg>

                          {/* Floating Tooltip */}
                          {activeHoverPoint && (
                            <div className="absolute top-4 left-4 bg-black border border-white/20 p-4 shadow-2xl text-[11px] font-mono space-y-1.5 backdrop-blur-md z-10 rounded-none">
                              <div className="text-white border-b border-white/10 pb-1 font-bold mb-2 flex items-center justify-between gap-6">
                                <span>MILESTONE: {activeHoverPoint.date.toUpperCase()}</span>
                                <span className="text-[#CCFF00]">ACTIVE</span>
                              </div>
                              <div className="flex justify-between gap-8">
                                <span className="text-white/40">SPEND:</span>
                                <span className="text-white font-black">{activeCampaign.currency}{activeHoverPoint.spend.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between gap-8">
                                <span className="text-white/40">EST. REACH:</span>
                                <span className="text-white font-black">{activeHoverPoint.reach.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between gap-8">
                                <span className="text-white/40">IMPRESSIONS:</span>
                                <span className="text-white font-black">{activeHoverPoint.impressions.toLocaleString()}</span>
                              </div>
                            </div>
                          )}

                          {!activeHoverPoint && (
                            <div className="absolute inset-x-0 bottom-4 text-center pointer-events-none">
                              <span className="inline-block bg-[#CCFF00]/10 text-[#CCFF00] border border-[#CCFF00]/20 px-3 py-1 text-[10px] font-mono tracking-wider uppercase">
                                Hover over coordinate nodes to analyze spending timeline
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Ad Creatives Ranked list */}
                      <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                        <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-6 flex items-center justify-between">
                          <span>Ad Creative Strategies & Delivery</span>
                          <span className="text-[10px] font-mono text-white/40 font-normal">Ranked by Meta Delivery Weight</span>
                        </h3>

                        <div className="space-y-4">
                          {activeCampaign.creatives.map((creative) => (
                            <div 
                              key={creative.id}
                              className="bg-[#050505] border border-white/10 p-5 rounded-none flex flex-col md:flex-row gap-6 justify-between hover:border-white/20 transition-all"
                            >
                              {/* Left info */}
                              <div className="flex-1 space-y-3">
                                <div className="flex items-center gap-3">
                                  <span className="text-[10px] font-mono font-black bg-[#CCFF00] text-black px-2.5 py-1 uppercase tracking-wider">
                                    {creative.type}
                                  </span>
                                  <h4 className="font-display text-base font-black text-white uppercase tracking-tight">{creative.name}</h4>
                                </div>
                                
                                <p className="text-xs text-white/80 leading-relaxed">
                                  <strong className="text-white uppercase tracking-wider text-[10px] font-mono font-bold block mb-1">Hook Formula:</strong> 
                                  {creative.hookType}
                                </p>
                                
                                <p className="text-xs text-white/60 leading-relaxed">
                                  <strong className="text-white uppercase tracking-wider text-[10px] font-mono font-bold block mb-1">Creative Strategy:</strong> 
                                  {creative.strategy}
                                </p>
                                
                                <div className="pt-3 border-t border-white/5 text-xs text-[#CCFF00] flex items-start gap-2">
                                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                  <p className="italic leading-relaxed">"{creative.performanceNote}"</p>
                                </div>
                              </div>

                              {/* Right Stats & Link */}
                              <div className="md:w-56 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 gap-4">
                                <div className="grid grid-cols-2 gap-2 text-center">
                                  <div className="bg-[#050505] p-2 border border-white/10">
                                    <p className="text-[8px] text-white/40 uppercase font-mono tracking-wider">Reach</p>
                                    <p className="text-xs font-black font-mono text-white">{creative.reach.toLocaleString()}</p>
                                  </div>
                                  <div className="bg-[#050505] p-2 border border-white/10">
                                    <p className="text-[8px] text-white/40 uppercase font-mono tracking-wider">Views</p>
                                    <p className="text-xs font-black font-mono text-white">{creative.impressions.toLocaleString()}</p>
                                  </div>
                                </div>

                                <a
                                  href={creative.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="w-full bg-transparent hover:bg-[#CCFF00] text-white hover:text-black border border-white/20 hover:border-[#CCFF00] font-display font-black text-[10px] tracking-widest uppercase py-3 rounded-none text-center transition-all flex items-center justify-center gap-2"
                                >
                                  <span>INSPECT ASSET</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Demographic Breakdown Heatmap */}
                      <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                        <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-2">
                          Audience Demographic Distribution
                        </h3>
                        <p className="text-xs text-white/50 mb-6 leading-relaxed">
                          Analyzing age and gender reach clusters to control targeting accuracy. High-performing campaigns focus heavily on the critical 25-34 and 18-24 decision-making segments.
                        </p>

                        <div className="space-y-4">
                          {activeCampaign.demographics.map((demo, index) => (
                            <div key={index} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-mono">
                                <span className="text-white/60">{demo.range} • {demo.gender.toUpperCase()}</span>
                                <span className="text-[#CCFF00] font-black">{demo.percentage}% ({demo.reach.toLocaleString()} Reached)</span>
                              </div>
                              <div className="w-full bg-[#050505] border border-white/10 h-3 rounded-none overflow-hidden">
                                <div 
                                  className="bg-[#CCFF00] h-full rounded-none transition-all duration-500"
                                  style={{ width: `${demo.percentage}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            )}

            {/* TAB 2: CREATIVE REELS PORTFOLIO */}
            {activeTab === 'reels' && (
              <motion.div
                key="reels-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="space-y-8"
              >
                {/* Search, Filter, Header Block */}
                <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h2 className="font-display text-2xl font-black text-white uppercase tracking-tight">Instagram Reels Strategy Library</h2>
                      <p className="text-xs text-white/50 mt-1 leading-relaxed max-w-xl">
                        A premium directory of short-form campaign assets deployed on Meta. Every asset is engineered using psychological scroll-stopping formulas calibrated to drive engagement.
                      </p>
                    </div>

                    {/* Search field */}
                    <div className="relative w-full md:w-80 border-b border-white/20 py-1">
                      <Search className="absolute left-0 top-3 w-4 h-4 text-white/40" />
                      <input
                        type="text"
                        placeholder="SEARCH HOOKS OR CATEGORIES..."
                        value={reelSearch}
                        onChange={(e) => setReelSearch(e.target.value)}
                        className="w-full bg-transparent pl-7 pr-4 py-2 text-xs focus:outline-none text-white font-mono placeholder-white/30 uppercase tracking-wider"
                      />
                    </div>
                  </div>

                  {/* Filter Categories */}
                  <div className="flex flex-wrap items-center gap-2 mt-6 pt-6 border-t border-white/10">
                    <span className="text-[10px] text-white/40 mr-3 font-mono uppercase tracking-widest font-black">Focus Filter:</span>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${selectedCategory === cat ? 'bg-[#CCFF00] text-black' : 'bg-[#050505] text-white/60 border border-white/10 hover:text-white hover:border-white/20'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reels Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredReels.map((reel, index) => (
                    <div 
                      key={index} 
                      className="bg-dark-card border border-white/10 p-6 flex flex-col justify-between group hover:border-white/30 transition-all rounded-none"
                    >
                      <div>
                        {/* Badges */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-white/40 bg-[#050505] px-2.5 py-1 border border-white/10">
                            {reel.category}
                          </span>
                          <span className="text-[10px] font-mono font-black text-black bg-[#CCFF00] px-2.5 py-1 uppercase tracking-wider">
                            {reel.metric}
                          </span>
                        </div>

                        <h3 className="font-display font-black text-lg text-white uppercase tracking-tight group-hover:text-[#CCFF00] transition-colors mb-3 leading-snug">
                          {reel.title}
                        </h3>

                        <div className="space-y-4">
                          <p className="text-xs text-white/80 leading-relaxed">
                            <strong className="text-white uppercase font-mono tracking-widest text-[9px] block mb-1">Scroll-Stopping Formula:</strong>
                            {reel.strategy}
                          </p>

                          <div className="bg-[#050505] p-4 border-l border-white/20 space-y-1.5">
                            <span className="text-[9px] text-white/40 font-mono block tracking-wider uppercase">CAMPAIGN INFLUENCE & CONVERSION LIFT:</span>
                            <span className="text-xs text-[#CCFF00] italic block font-medium">"{reel.impact}"</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/10">
                        <a
                          href={reel.url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-full bg-[#050505] hover:bg-[#CCFF00] text-white hover:text-black border border-white/10 hover:border-[#CCFF00] py-3 text-[10px] font-mono font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 rounded-none"
                        >
                          <Play className="w-3 h-3 shrink-0 fill-current" />
                          <span>LAUNCH METADATA LINK</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  ))}

                  {filteredReels.length === 0 && (
                    <div className="col-span-full bg-dark-card border border-white/10 p-12 text-center rounded-none">
                      <p className="text-sm text-white/60">No creative reels matching your filter queries found.</p>
                      <button 
                        onClick={() => { setReelSearch(''); setSelectedCategory('All'); }}
                        className="text-xs text-[#CCFF00] mt-3 underline uppercase font-mono tracking-wider font-bold"
                      >
                        Reset search queries
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* TAB 3: STRATEGY & SIMULATOR */}
            {activeTab === 'strategy' && (
              <motion.div
                key="strategy-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left: Interactive Media buying simulator */}
                <div className="lg:col-span-7 bg-dark-card border border-white/10 p-6 md:p-8 rounded-none flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-[#CCFF00] font-mono uppercase tracking-widest font-black block mb-1">
                      REAL-TIME ALLOCATION CALCULATOR
                    </span>
                    <h2 className="font-display text-2xl font-black text-white uppercase tracking-tight mb-3">
                      Performance Marketing Forecaster
                    </h2>
                    <p className="text-xs text-white/60 mb-8 leading-relaxed">
                      Plan your next paid campaign budget. This model scales conversions, impressions, and CPA outcomes using local parameters calibrated against Yashwant's 2.5 years of active client results.
                    </p>

                    {/* Inputs */}
                    <div className="space-y-8">
                      
                      {/* Vertical Selector */}
                      <div className="space-y-3">
                        <label className="text-[10px] font-mono font-black text-white uppercase tracking-widest block">
                          Campaign Vertical & Business Category:
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setSimIndustry('hospitality')}
                            className={`px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-all rounded-none ${simIndustry === 'hospitality' ? 'bg-[#CCFF00] text-black' : 'bg-[#050505] text-white/60 border border-white/10 hover:text-white hover:border-white/20'}`}
                          >
                            Hospitality
                          </button>
                          <button
                            type="button"
                            onClick={() => setSimIndustry('retail')}
                            className={`px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-all rounded-none ${simIndustry === 'retail' ? 'bg-[#CCFF00] text-black' : 'bg-[#050505] text-white/60 border border-white/10 hover:text-white hover:border-white/20'}`}
                          >
                            Retail & E-comm
                          </button>
                          <button
                            type="button"
                            onClick={() => setSimIndustry('lead-gen')}
                            className={`px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-all rounded-none ${simIndustry === 'lead-gen' ? 'bg-[#CCFF00] text-black' : 'bg-[#050505] text-white/60 border border-white/10 hover:text-white hover:border-white/20'}`}
                          >
                            Local Lead Gen
                          </button>
                        </div>
                      </div>

                      {/* Spend Slider */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs uppercase tracking-wider">
                          <span className="text-white/80 font-display font-bold">Planned Monthly Spend:</span>
                          <span className="text-[#CCFF00] font-mono font-black text-lg">
                            £{simSpend.toLocaleString()}
                          </span>
                        </div>
                        <input
                          type="range"
                          min="100"
                          max="10000"
                          step="100"
                          value={simSpend}
                          onChange={(e) => setSimSpend(Number(e.target.value))}
                          className="w-full accent-[#CCFF00] cursor-pointer h-1.5 bg-[#050505] appearance-none"
                        />
                        <div className="flex justify-between text-[9px] text-white/40 font-mono uppercase tracking-wider">
                          <span>£100</span>
                          <span>£5,000</span>
                          <span>£10,000</span>
                        </div>
                      </div>

                      {/* Frequency Slider */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-xs uppercase tracking-wider">
                          <span className="text-white/80 font-display font-bold">Target Frequency Cap:</span>
                          <span className="text-[#CCFF00] font-mono font-black text-lg">{simFrequency}x</span>
                        </div>
                        <input
                          type="range"
                          min="1.0"
                          max="3.0"
                          step="0.1"
                          value={simFrequency}
                          onChange={(e) => setSimFrequency(Number(e.target.value))}
                          className="w-full accent-[#CCFF00] cursor-pointer h-1.5 bg-[#050505] appearance-none"
                        />
                        <div className="flex justify-between text-[9px] text-white/40 font-mono uppercase tracking-wider">
                          <span>1.0x (Broad reach)</span>
                          <span>2.0x (High recall point)</span>
                          <span>3.0x (Aggressive Retarget)</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Strategic feedback banner */}
                  <div className="mt-8 pt-6 border-t border-white/10 bg-[#050505] p-5 border-l-2 border-[#CCFF00]">
                    <h4 className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-1.5">STRATEGIST MEDIA ALLOCATION PLAN</h4>
                    <p className="text-xs text-white/80 leading-relaxed italic">
                      "For a budget allocation of <strong className="text-[#CCFF00]">£{simSpend.toLocaleString()}</strong> in {simIndustry === 'hospitality' ? 'hospitality dining' : simIndustry === 'retail' ? 'local e-commerce' : 'lead generation'}, we recommend investing 80% to Reels-focused broad geo-targeting utilizing high-contrast typographic overlays, and 20% to direct custom retargeting lists capped at a structured {simFrequency}x frequency to capture active {projections.conversionLabel}."
                    </p>
                  </div>
                </div>

                {/* Right: Calculated Forecast Outcomes */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Outcomes Panel */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                    <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-6 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#CCFF00]" />
                      Projected Campaign Milestones
                    </h3>

                    <div className="space-y-4">
                      <div className="bg-[#050505] border border-white/10 p-4 flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-white/40 uppercase font-mono block tracking-wider">EST. IMPRESSIONS (CPM £{projections.cpm})</span>
                          <span className="text-[10px] text-white/50 block">Total ad views generated</span>
                        </div>
                        <span className="text-xl font-mono font-black text-white">{projections.impressions.toLocaleString()}</span>
                      </div>

                      <div className="bg-[#050505] border border-white/10 p-4 flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-white/40 uppercase font-mono block tracking-wider">PROJECTED REACH</span>
                          <span className="text-[10px] text-white/50 block">Unique local consumers</span>
                        </div>
                        <span className="text-xl font-mono font-black text-white">{projections.reach.toLocaleString()}</span>
                      </div>

                      <div className="bg-[#050505] border border-white/10 p-4 flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-white/40 uppercase font-mono block tracking-wider">EST. {projections.conversionLabel.toUpperCase()}</span>
                          <span className="text-[10px] text-white/50 block">Historical conversion coefficient</span>
                        </div>
                        <span className="text-xl font-mono font-black text-[#CCFF00]">{projections.conversions.toLocaleString()}</span>
                      </div>

                      <div className="bg-[#050505] border border-white/10 p-4 flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-white/40 uppercase font-mono block tracking-wider">TARGET COST-PER-ACQUISITION (CPA)</span>
                          <span className="text-[10px] text-white/50 block">Estimated client acquisition cost</span>
                        </div>
                        <span className="text-lg font-mono font-black text-white">
                          £{projections.cpa}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Playbook Tenets */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                    <h3 className="font-display text-sm font-black text-white tracking-widest uppercase mb-4 flex items-center gap-2">
                      <Award className="w-4 h-4 text-[#CCFF00]" />
                      Ad Optimization Playbook
                    </h3>
                    <p className="text-xs text-white/60 mb-6 leading-relaxed">
                      Yashwant's active methodology designed to outpace automated standard delivery tools:
                    </p>

                    <div className="space-y-4">
                      <div className="flex gap-3 text-xs leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white uppercase tracking-wider font-mono text-[10px] block mb-0.5">Micro-Budget Multi-Campaign Funnel:</strong>
                          <p className="text-white/60">Structuring distinct ad sets for broad awareness and call-to-actions to systematically convert high-intent users with low CPA overhead.</p>
                        </div>
                      </div>

                      <div className="flex gap-3 text-xs leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white uppercase tracking-wider font-mono text-[10px] block mb-0.5">Scroll Stopping Hook Iteration:</strong>
                          <p className="text-white/60">Testing three separate first-3-second typographic styles to break scrolling habit loops on Instagram reels.</p>
                        </div>
                      </div>

                      <div className="flex gap-3 text-xs leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white uppercase tracking-wider font-mono text-[10px] block mb-0.5">Strict Audience Fatigue Control:</strong>
                          <p className="text-white/60">Scaling ad delivery smoothly up to 2.2x frequency, then cycling fresh supporting creatives to completely block ad blindness.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 4: CONNECT / AUDIT REQUEST */}
            {activeTab === 'contact' && (
              <motion.div
                key="contact-tab"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                {/* Left Story Side */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Profile Story */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                    <h2 className="font-display text-xl font-black text-white uppercase tracking-tight mb-3">About Yashwant Rathod</h2>
                    <p className="text-xs text-white/80 leading-relaxed mb-4">
                      I am a specialized media buyer and paid traffic architect with 2.5 years of active, in-the-trenches experience managing and optimizing local customer acquisition funnels across hospitality and premium brand verticals, recently serving as a primary architect at the growth agency <strong className="text-[#CCFF00]">Vision10x</strong>.
                    </p>
                    <p className="text-xs text-white/60 leading-relaxed">
                      By aligning high-tempo visual creative hooks directly with strict localized geo-targeting algorithms on Meta, I replace vanity click stats with true-to-life revenue metrics: direct customer inquiries, bookings, retail sales, customer calls, and highly optimized acquisition funnels.
                    </p>
                  </div>

                  {/* Expertise Table */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none space-y-4">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest">Expertise Matrix</h3>
                    
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex justify-between items-center border-b border-white/10 pb-2">
                        <span className="text-white/40">SPECIALIZATION:</span>
                        <span className="text-white font-bold">Media Buying & Paid Traffic</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-white/10 pb-2">
                        <span className="text-white/40">RECENT AGENCY:</span>
                        <span className="text-[#CCFF00] font-black font-bold">Vision10x</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-white/10 pb-2">
                        <span className="text-white/40">PRIMARY PLATFORM:</span>
                        <span className="text-white font-bold">Meta (Instagram / FB Ads)</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-white/10 pb-2">
                        <span className="text-white/40">CORE STRENGTHS:</span>
                        <span className="text-[#CCFF00] font-black">Reels Hooks & Local Scaling</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/40">TENURE:</span>
                        <span className="text-[#CCFF00] font-black font-bold">2.5 Years Verified</span>
                      </div>
                    </div>
                  </div>

                  {/* Skills tags */}
                  <div className="bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                    <h3 className="font-display text-xs font-black text-white uppercase tracking-widest mb-4">Verified Optimization Arsenal</h3>
                    <div className="flex flex-wrap gap-2">
                      {['Meta Ads Manager', 'Local Geo-targeting', 'Ad Recall Lifting', 'CPA Containment', 'Creative Testing Loops', 'Hook Script Direction', 'Instagram Reels Optimization', 'Budget Forecast Projection', 'Analytical Auditing', 'Cohort Retention'].map((skill) => (
                        <span key={skill} className="bg-[#050505] border border-white/10 text-white/80 text-[10px] font-mono px-3 py-1.5 rounded-none uppercase tracking-wider">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Form Side */}
                <div className="lg:col-span-7 bg-dark-card border border-white/10 p-6 md:p-8 rounded-none">
                  <span className="text-[10px] text-[#CCFF00] font-mono uppercase tracking-widest font-black block mb-1">
                    PERFORMANCE ALIGNMENT
                  </span>
                  <h2 className="font-display text-2xl font-black text-white uppercase tracking-tight mb-3">
                    Request a Complimentary Meta Ads Audit
                  </h2>
                  <p className="text-xs text-white/50 mb-8 leading-relaxed">
                    Ready to maximize your active ROAS, contain campaign CPA, or optimize your Instagram visual covers? Input your current challenges below to schedule a concrete strategy review.
                  </p>

                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-white/60">YOUR NAME *</label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="YASHWANT RATHOD"
                          className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-[#CCFF00] placeholder-white/20 uppercase tracking-wide font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase tracking-wider text-white/60">EMAIL ADDRESS *</label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="NAME@COMPANY.COM"
                          className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-[#CCFF00] placeholder-white/20 uppercase tracking-wide font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-white/60">BRAND NAME / WEBSITE (OPTIONAL)</label>
                      <input
                        type="text"
                        value={formCompany}
                        onChange={(e) => setFormCompany(e.target.value)}
                        placeholder="THE KITCHEN DIGITAL"
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-[#CCFF00] placeholder-white/20 uppercase tracking-wide font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase tracking-wider text-white/60">OUTLINE CURRENT MARKETING CHALLENGES & MONTHLY BUDGET GOALS *</label>
                      <textarea
                        required
                        rows={5}
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder="PLEASE SPECIFY CURRENT MONTHLY SPEND, MAIN GEOGRAPHICAL FOCUS, AND WHAT PERFORMANCE BENCHMARKS (CPA, CTR, FREQUENCY) YOU AIM TO OPTIMIZE..."
                        className="w-full bg-[#050505] border border-white/10 rounded-none px-4 py-3 text-xs text-white focus:outline-none focus:border-[#CCFF00] placeholder-white/20 uppercase tracking-wide font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#CCFF00] text-black font-display font-black text-xs tracking-widest uppercase py-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#CCFF00] hover:bg-transparent hover:text-[#CCFF00]"
                    >
                      <Send className="w-4 h-4" />
                      <span>SUBMIT CAMPAIGN AUDIT REQUEST</span>
                    </button>

                    {formSuccess && (
                      <div className="p-4 bg-[#CCFF00]/10 border border-[#CCFF00]/30 rounded-none text-xs text-[#CCFF00] font-mono text-center flex items-center justify-center gap-2 animate-pulse">
                        <CheckSquare className="w-4 h-4 shrink-0" />
                        <span>AUDIT REQUEST TRANSMITTED. YASHWANT WILL RESPOND WITHIN 24 HOURS.</span>
                      </div>
                    )}
                  </form>

                  {/* Footer details inside contact block */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#CCFF00]" />
                      <span>Email:</span>
                      <a href="mailto:yashwantnrathod@gmail.com" className="text-white hover:text-[#CCFF00] font-bold">
                        yashwantnrathod@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#CCFF00]" />
                      <span>WhatsApp/Call:</span>
                      <a href="https://wa.me/919322867229" target="_blank" rel="noreferrer" className="text-white hover:text-[#CCFF00] font-bold">
                        +91 9322867229
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#CCFF00]" />
                      <span>Panvel, Navi Mumbai, India</span>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

        {/* Big Editorial Quote section - matching the theme aesthetic */}
        <section className="mt-20 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-4 gap-8 items-center bg-white text-black p-8 rounded-none">
          <div className="col-span-1">
            <div className="text-[10px] uppercase font-black tracking-widest text-black/50 font-mono">Recent Partner</div>
            <div className="font-black italic text-lg text-black">The Kitchen Digital</div>
          </div>
          <div className="col-span-1 sm:col-span-2 text-center md:border-x md:border-black/10 px-4 md:px-8">
            <div className="text-[10px] uppercase font-black tracking-widest opacity-40 font-mono">Key Campaign Insight</div>
            <div className="text-sm font-bold uppercase leading-tight italic mt-1 text-black font-display">
              "Redesigning retargeting workflows & capping frequency below 2.2x decreases localized CPA by 45% in 90 days."
            </div>
          </div>
          <div className="col-span-1 text-right">
            <div className="text-[10px] uppercase font-black tracking-widest text-black/50 font-mono">Direct Contact</div>
            <div className="font-black text-black leading-tight">
              <a href="mailto:yashwantnrathod@gmail.com" className="hover:underline block">yashwantnrathod@gmail.com</a>
              <a href="https://wa.me/919322867229" target="_blank" rel="noreferrer" className="text-xs text-black/80 hover:text-black font-mono block mt-1">+91 9322867229 (WhatsApp)</a>
            </div>
          </div>
        </section>

        {/* Global Footer info */}
        <footer className="mt-12 text-center text-[10px] text-white/30 font-mono tracking-widest uppercase">
          YASHWANT RATHOD PORTFOLIO © 2026 • SCALING LOCAL BRAND HORIZONS THROUGH SCIENTIFIC MEDIA BUYING
        </footer>

      </div>
    </div>
  );
}
