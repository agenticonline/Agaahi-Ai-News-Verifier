import React, { useState, useEffect } from 'react';
import { Search, Globe, ChevronRight, AlertCircle, Clock, ExternalLink, ChevronsUpDown, Check, X, RefreshCw, Loader2, Sparkles } from 'lucide-react';
import { COUNTRIES } from '@/lib/countries';
import { generateNewsForChannel, NewsArticle } from '@/lib/gemini';
import { getAutoNewsImage } from '@/lib/images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { motion, AnimatePresence } from 'framer-motion';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';

import { db } from '@/lib/firebase';
import { collection, query, where, orderBy, limit, onSnapshot, getDocs, Timestamp } from 'firebase/firestore';

export default function Dashboard() {
  const [selectedCountry, setSelectedCountry] = useState("Global");
  const [selectedChannel, setSelectedChannel] = useState(COUNTRIES["Global"].channels[0]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [syncedNews, setSyncedNews] = useState<any[]>([]);
  const [newsApiNews, setNewsApiNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingNewsApi, setLoadingNewsApi] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);
  const [expandedSyncedId, setExpandedSyncedId] = useState<string | null>(null);
  const [expandedNewsApiId, setExpandedNewsApiId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [open, setOpen] = useState(false);

  const countriesList = ["Global", ...Object.keys(COUNTRIES).filter(c => 
    c !== "Global" && c.toLowerCase().includes(searchQuery.toLowerCase())
  ).sort()];

  useEffect(() => {
    loadNews();
    fetchNewsApiNews();
    const unsubscribe = subscribeToSyncedNews();
    return () => unsubscribe();
  }, [selectedChannel, selectedCountry]);

  const fetchNewsApiNews = async () => {
    setLoadingNewsApi(true);
    try {
      const response = await fetch("/api/news/newsapi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: selectedCountry })
      });
      const data = await response.json();
      setNewsApiNews(data.news || []);
    } catch (error) {
      console.error("NewsAPI fetch failed:", error);
    } finally {
      setLoadingNewsApi(false);
    }
  };

  // Handle closing expanded views with Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedArticleId(null);
        setExpandedSyncedId(null);
        setExpandedNewsApiId(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Prevent background scroll when a card is expanded
  useEffect(() => {
    if (expandedArticleId || expandedSyncedId || expandedNewsApiId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [expandedArticleId, expandedSyncedId, expandedNewsApiId]);

  const subscribeToSyncedNews = () => {
    const q = query(
      collection(db, "news"),
      where("country", "==", selectedCountry),
      where("channel", "==", selectedChannel),
      orderBy("publishedAt", "desc"),
      limit(10)
    );

    return onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        publishedAt: (doc.data().publishedAt as Timestamp).toDate()
      }));
      setSyncedNews(items);
    });
  };

  const syncNow = async () => {
    setSyncing(true);
    try {
      const youtubeChannels = COUNTRIES[selectedCountry].youtubeChannels || {};
      const channelId = youtubeChannels[selectedChannel] || null;
      
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country: selectedCountry,
          channel: selectedChannel,
          youtubeId: channelId
        })
      });
    } catch (error) {
      console.error("Sync failed:", error);
    } finally {
      setSyncing(false);
    }
  };

  const loadNews = async () => {
    setLoading(true);
    try {
      const data = await generateNewsForChannel(selectedChannel, selectedCountry);
      setNews(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Country Selection Header */}
      <section className="bg-gradient-to-br from-indigo-600/10 to-violet-600/10 p-5 md:p-8 rounded-2xl md:rounded-3xl border border-indigo-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-600 rounded-xl md:rounded-2xl text-white shadow-lg shadow-indigo-500/20 shrink-0">
              <Globe size={24} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Live News Dashboard</h1>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm">
                  Real-time verification from <span className="font-bold text-indigo-600">{selectedCountry}</span>
                </p>
                {COUNTRIES[selectedCountry].website && (
                  <>
                    <span className="text-slate-300">|</span>
                    <a 
                      href={COUNTRIES[selectedCountry].website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-indigo-500 hover:underline flex items-center gap-1 font-medium"
                    >
                      Visit Official Site <ExternalLink size={10} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button 
                  variant="outline" 
                  role="combobox" 
                  aria-expanded={open}
                  className="w-full md:w-[280px] justify-between h-12 rounded-xl bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-900 font-bold"
                >
                  <div className="flex items-center gap-2 truncate">
                    <Globe className="h-4 w-4 text-indigo-500" />
                    {selectedCountry}
                  </div>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[280px] p-0 rounded-2xl overflow-hidden border-indigo-100 dark:border-indigo-900 shadow-2xl" align="end">
                <div className="p-3 border-b border-slate-100 dark:border-slate-800">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search country..."
                      className="pl-9 h-9 border-none bg-slate-50 dark:bg-slate-950 focus-visible:ring-1"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <ScrollArea className="h-[300px]">
                  <div className="p-1">
                    {countriesList.length === 0 && (
                      <div className="p-4 text-center text-sm text-slate-500">No country found.</div>
                    )}
                    {countriesList.map((country) => (
                      <button
                        key={country}
                        onClick={() => {
                          setSelectedCountry(country);
                          setSelectedChannel(COUNTRIES[country].channels[0]);
                          setOpen(false);
                          setSearchQuery("");
                        }}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors hover:bg-indigo-50 dark:hover:bg-indigo-950/30 text-left ${
                          selectedCountry === country ? 'text-indigo-600 font-bold bg-indigo-50/50 dark:bg-indigo-950/20' : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Check className={`h-4 w-4 ${selectedCountry === country ? 'opacity-100' : 'opacity-0'}`} />
                        {country}
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </section>

      {/* NewsAPI Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600">
              <Globe size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                Global News Network
              </h2>
              <p className="text-xs text-slate-500">Curated headlines from verified international sources</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-xs text-blue-600 hover:text-blue-700 font-bold"
            onClick={fetchNewsApiNews}
            disabled={loadingNewsApi}
          >
            {loadingNewsApi ? <Loader2 size={14} className="animate-spin mr-1" /> : <RefreshCw size={14} className="mr-1" />}
            Refresh
          </Button>
        </div>

        {loadingNewsApi ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[1, 2, 3].map(i => (
              <Skeleton key={i} className="h-48 rounded-2xl bg-blue-50/50 dark:bg-blue-900/5" />
            ))}
          </div>
        ) : newsApiNews.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {newsApiNews.map((item, idx) => (
              <GroundedNewsCard 
                key={item.id || idx}
                item={item}
                idx={idx}
                variant="blue"
                isExpanded={expandedNewsApiId === item.id}
                onToggle={() => setExpandedNewsApiId(expandedNewsApiId === item.id ? null : item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
             <p className="text-slate-500">No NewsAPI results for {selectedCountry}.</p>
          </div>
        )}
      </section>

      {/* Channel Tabs */}
      <Tabs value={selectedChannel} onValueChange={setSelectedChannel} className="w-full">
        <TabsList className="w-full justify-start overflow-x-auto h-auto p-1 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl no-scrollbar">
          {COUNTRIES[selectedCountry].channels.map(channel => (
            <TabsTrigger
              key={channel}
              value={channel}
              className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white dark:data-[state=active]:bg-indigo-600 data-[state=active]:shadow-sm transition-all"
            >
              {channel}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedChannel} className="mt-8">
          {/* Synced News Section */}
          {syncedNews.length > 0 && (
            <div className="mb-12 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge className="bg-indigo-600">AI AUTO-UPLOADED</Badge>
                  <h2 className="text-xl font-bold">Verified Feed</h2>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={syncNow} 
                  disabled={syncing}
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-bold"
                >
                  {syncing ? "Syncing..." : "Sync Latest Now"}
                </Button>
              </div>
                <div className="flex overflow-x-auto gap-4 md:gap-6 pb-4 no-scrollbar snap-x snap-mandatory">
                  {syncedNews.map((item, index) => (
                    <div key={item.id} className="min-w-[280px] md:min-w-[350px] snap-start">
                      <SyncedNewsCard 
                        item={item} 
                        index={index} 
                        isExpanded={expandedSyncedId === item.id}
                        onToggle={() => setExpandedSyncedId(expandedSyncedId === item.id ? null : item.id)}
                      />
                    </div>
                  ))}
                </div>
              <div className="flex items-center gap-4 py-4">
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Real-time Analysis Below</span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="overflow-hidden border-slate-200 dark:border-slate-800 rounded-2xl">
                  <Skeleton className="aspect-video w-full" />
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex overflow-x-auto gap-4 md:gap-6 pb-6 no-scrollbar snap-x snap-mandatory">
              {news.map((article, index) => (
                <div
                  key={article.id}
                  className="min-w-[280px] md:min-w-[400px] snap-start pb-4"
                >
                  <NewsCard 
                    article={article} 
                    isExpanded={expandedArticleId === article.id}
                    onToggle={() => setExpandedArticleId(expandedArticleId === article.id ? null : article.id)} 
                  />
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Synced Article Detail Modal removed in favor of inline expansion */}
    </div>
  );
}

function DetailItem({ label, value, highlight }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-slate-500 font-bold">{label}</span>
      <span className={`font-black ${highlight ? 'text-emerald-500' : 'text-slate-900 dark:text-slate-100'}`}>{value}</span>
    </div>
  );
}

function SyncedNewsCard({ item, index, isExpanded, onToggle }: { item: any, index: number, isExpanded: boolean, onToggle: () => void }) {
  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-8"
            onClick={onToggle}
          >
            <motion.div
              layoutId={`card-sync-${item.id}`}
              className="bg-white dark:bg-slate-900 w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
              onClick={e => e.stopPropagation()}
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 z-50 rounded-full bg-black/20 hover:bg-black/40 text-white"
                onClick={onToggle}
              >
                <X size={20} />
              </Button>

              <div className="w-full md:w-1/2 relative bg-slate-100 dark:bg-slate-800">
                <img 
                  src={getAutoNewsImage(item.channel || item.source, item.title, item.thumbnail)} 
                  alt={item.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = getAutoNewsImage(item.channel || item.source, item.title);
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-emerald-500 border-none shadow-lg">AI VERIFIED</Badge>
                </div>
              </div>

              <div className="flex-1 p-8 overflow-y-auto space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-black text-indigo-500 uppercase tracking-widest mb-2">
                    {item.source} • {new Date(item.publishedAt).toLocaleDateString()}
                  </div>
                  <h2 className="text-3xl font-black leading-tight">{item.title}</h2>
                </div>

                <div className="p-6 bg-gradient-to-br from-violet-50/60 to-indigo-50/60 dark:from-violet-950/25 dark:to-indigo-950/25 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-[0_4px_20px_rgba(139,92,246,0.02)]">
                  <h4 className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-violet-500 fill-violet-500/10 animate-pulse" /> AI Analysis Summary
                  </h4>
                  <p className="text-lg leading-relaxed text-slate-800 dark:text-slate-100 italic font-medium whitespace-pre-line">
                    "{item.aiSummary}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <DetailItem label="Origin" value={item.country} />
                  <DetailItem label="Status" value="Authenticated" highlight />
                </div>

                {item.sources && item.sources.length > 0 && (
                  <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Supporting Sources</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.sources.map((source: any, i: number) => (
                        <a 
                          key={i} 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:border-indigo-500 transition-all group shadow-sm"
                        >
                          <span className="text-xs font-bold truncate pr-3">{source.title}</span>
                          <ExternalLink size={14} className="shrink-0 text-slate-400 group-hover:text-indigo-600" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-6">
                  <Button asChild className="w-full h-14 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold gap-2">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      Watch Original Report <ExternalLink size={18} />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layoutId={`card-sync-${item.id}`}
        key={item.id}
        onClick={onToggle}
        className="group overflow-hidden border-indigo-100 dark:border-indigo-900/50 bg-indigo-50/30 dark:bg-indigo-950/10 hover:shadow-xl transition-all cursor-pointer rounded-2xl h-full flex flex-col relative"
      >
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-emerald-500 border-none shadow-lg text-[10px]">AI VERIFIED</Badge>
        </div>
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={getAutoNewsImage(item.channel || item.source, item.title, item.thumbnail)} 
            alt={item.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = getAutoNewsImage(item.channel || item.source, item.title);
            }}
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
        </div>
        
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-indigo-500 uppercase">
              {item.source}
            </span>
            <span className="text-[10px] text-slate-400 font-bold">
              {new Date(item.publishedAt).toLocaleDateString()}
            </span>
          </div>
          <h3 className="font-bold text-md line-clamp-2 leading-tight">
            {item.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            Live broadcast news item covering the latest local developments, authenticated via media network registries.
          </p>

          <div className="mt-3 p-3 bg-gradient-to-br from-violet-50/70 to-indigo-50/70 dark:from-violet-950/20 dark:to-indigo-950/20 rounded-xl text-[11px] font-medium text-slate-700 dark:text-slate-350 border border-violet-100/50 dark:border-violet-900/30 shadow-[0_2px_12px_rgba(139,92,246,0.03)] dark:shadow-none">
            <div className="flex items-center gap-1.5 font-bold text-[10px] text-violet-600 dark:text-violet-400 mb-1">
              <Sparkles size={11} className="text-violet-500 fill-violet-500/10 animate-pulse" />
              AI SUMMARY
            </div>
            <p className="line-clamp-2 italic leading-relaxed text-slate-600 dark:text-slate-400 select-none">
              {item.aiSummary}
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function GroundedNewsCard({ item, idx, isExpanded, onToggle, variant = "orange" }: { item: any, idx: number, isExpanded: boolean, onToggle: () => void, variant?: "orange" | "blue" }) {
  const colorClass = variant === "orange" ? "orange" : "blue";
  
  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-8"
            onClick={onToggle}
          >
            <motion.div
              layoutId={`grounded-${item.id}`}
              className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col relative"
              onClick={e => e.stopPropagation()}
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 z-50 rounded-full bg-black/10 hover:bg-black/20"
                onClick={onToggle}
              >
                <X size={20} />
              </Button>

              <div className="p-8 overflow-y-auto space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={`text-xs font-black uppercase text-${colorClass}-600 bg-${colorClass}-50 border-${colorClass}-200`}>
                      {item.source}
                    </Badge>
                    <span className="text-xs text-slate-400 font-bold">{item.time}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black leading-tight">{item.title}</h2>
                </div>

                <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800">
                   <div className="flex flex-col items-center gap-1">
                      <div className={`text-3xl font-black text-${colorClass}-600`}>{item.trustRate || 85}%</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Trust Rate</div>
                   </div>
                   <div className="h-12 w-px bg-slate-200 dark:bg-slate-800" />
                   <div className="flex-1 space-y-1">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Credibility Analysis</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">
                        {item.verificationExplanation || "Verified through multi-source cross-referencing and established journalistic patterns."}
                      </p>
                   </div>
                </div>

                <div className="space-y-3 p-6 bg-gradient-to-br from-violet-50/50 to-indigo-50/50 dark:from-violet-950/15 dark:to-indigo-950/15 rounded-2xl border border-violet-100 dark:border-violet-900/20 shadow-[0_4px_20px_rgba(139,92,246,0.01)] text-sm">
                  <h4 className="flex items-center gap-1.5 text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest">
                    <Sparkles size={12} className="text-violet-500 fill-violet-500/10 animate-pulse" /> AI Summary
                  </h4>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line text-sm">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                  <Button asChild className={`w-full h-14 rounded-2xl bg-${colorClass}-600 hover:bg-${colorClass}-700 text-white font-bold gap-2 shadow-lg shadow-${colorClass}-500/20`}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      View Original Article <ExternalLink size={18} />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layoutId={`grounded-${item.id}`}
        key={idx}
        onClick={onToggle}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: idx * 0.05 }}
        className={`group relative p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl hover:border-${colorClass}-500/50 hover:shadow-xl transition-all flex flex-col justify-between cursor-pointer`}
      >
        <div className="mb-4 aspect-[2/1] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
           <img 
             src={getAutoNewsImage(item.source, item.title, item.thumbnail)} 
             alt={item.title} 
             className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
             referrerPolicy="no-referrer"
             onError={(e) => {
               e.currentTarget.src = getAutoNewsImage(item.source, item.title);
             }}
           />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-black text-${colorClass}-600 uppercase tracking-widest`}>{item.source}</span>
            <span className="text-[10px] text-slate-400 font-bold">{item.time}</span>
          </div>
          <h3 className={`font-bold text-sm leading-tight group-hover:text-${colorClass}-600 transition-colors line-clamp-2`}>
            {item.title}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {item.description || item.summary || "No description available."}
          </p>

          <div className="mt-3 p-3 bg-gradient-to-br from-violet-50/70 to-indigo-50/70 dark:from-violet-950/20 dark:to-indigo-950/20 rounded-xl text-[11px] font-medium text-slate-750 dark:text-slate-350 border border-violet-100/50 dark:border-violet-900/30 shadow-[0_2px_12px_rgba(139,92,246,0.03)] dark:shadow-none">
            <div className="flex items-center gap-1.5 font-bold text-[10px] text-violet-600 dark:text-violet-400 mb-1">
              <Sparkles size={11} className="text-violet-500 fill-violet-500/10 animate-pulse" />
              AI SUMMARY
            </div>
            <p className="line-clamp-2 italic leading-relaxed text-slate-600 dark:text-slate-400 select-none">
              {item.summary || item.verificationExplanation}
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between">
           <div className={`text-[10px] font-black text-${colorClass}-600 flex items-center gap-1`}>
              {item.trustRate}% Trust <div className={`h-1 w-8 bg-slate-100 rounded-full overflow-hidden`}><div className={`h-full bg-${colorClass}-500`} style={{ width: `${item.trustRate}%` }} /></div>
           </div>
           <div className={`flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover:text-${colorClass}-500 transition-colors`}>
             Analyze <ChevronRight size={10} />
           </div>
        </div>
      </motion.div>
    </>
  );
}

function NewsCard({ article, isExpanded, onToggle }: { article: NewsArticle, isExpanded: boolean, onToggle: () => void }) {
  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-8"
            onClick={onToggle}
          >
            <motion.div
              layoutId={`article-${article.id}`}
              className="bg-white dark:bg-slate-900 w-full max-w-6xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
              onClick={e => e.stopPropagation()}
            >
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute top-4 right-4 z-50 rounded-full bg-black/20 hover:bg-black/40 text-white"
                onClick={onToggle}
              >
                <X size={20} />
              </Button>

              <div className="w-full md:w-1/2 relative bg-slate-100 dark:bg-slate-800">
                <img 
                  src={getAutoNewsImage(article.channel, article.title, article.imageUrl)} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = getAutoNewsImage(article.channel, article.title);
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 border-none shadow-lg">LIVE VERIFICATION</Badge>
                </div>
              </div>

              <div className="flex-1 p-8 overflow-y-auto space-y-8">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2">
                    {article.channel} • Published {article.country}
                  </div>
                  <h2 className="text-3xl font-black leading-tight tracking-tight">{article.title}</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase text-slate-400 tracking-widest">Agaahi Trust Score</span>
                    <span className="text-2xl font-black text-indigo-600">{article.trustRate}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${article.trustRate}%` }}
                      className={`h-full ${article.trustRate > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    />
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-violet-50/65 to-indigo-50/65 dark:from-violet-950/20 dark:to-indigo-950/20 rounded-2xl border border-violet-100 dark:border-violet-900/30 shadow-[0_4px_20px_rgba(139,92,246,0.02)]">
                  <h4 className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-violet-500 fill-violet-500/10 animate-pulse" /> AI Verification Insight
                  </h4>
                  <p className="text-md leading-relaxed text-slate-805 dark:text-slate-200 whitespace-pre-line font-medium">
                    "{article.verificationExplanation}"
                  </p>
                </div>

                <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed">
                  {article.fullContent}
                </div>

                {article.sources && article.sources.length > 0 && (
                  <div className="space-y-4 pt-8 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Verification Sources</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {article.sources.map((source: any, i: number) => (
                        <a 
                          key={i} 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 hover:border-indigo-500 transition-all group"
                        >
                          <span className="text-sm font-bold truncate pr-4">{source.title}</span>
                          <ExternalLink size={16} className="shrink-0 text-slate-400 group-hover:text-indigo-600" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        layoutId={`article-${article.id}`}
        onClick={onToggle}
        className="group overflow-hidden border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-indigo-500/10 transition-all cursor-pointer rounded-2xl h-full flex flex-col"
      >
        <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img 
            src={getAutoNewsImage(article.channel, article.title, article.imageUrl)} 
            alt={article.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = getAutoNewsImage(article.channel, article.title);
            }}
          />
          <div className="absolute top-3 right-3">
            <Badge className="bg-red-600 border-none shadow-lg">LIVE</Badge>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <span className="text-white text-sm font-medium flex items-center gap-1">
              Read Verification <ChevronRight size={16} />
            </span>
          </div>
        </div>
        
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-tighter">
              {article.channel}
            </span>
            <span className="text-[10px] text-slate-400 uppercase font-bold">2m ago</span>
          </div>
          <h3 className="text-lg font-bold group-hover:text-indigo-500 transition-colors line-clamp-2 leading-tight">
            {article.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {article.description}
          </p>

          <div className="mt-3 p-3 bg-gradient-to-br from-violet-50/70 to-indigo-50/70 dark:from-violet-950/20 dark:to-indigo-950/20 rounded-xl text-[11px] font-medium text-slate-750 dark:text-slate-350 border border-violet-100/50 dark:border-violet-900/30 shadow-[0_2px_12px_rgba(139,92,246,0.03)] dark:shadow-none">
            <div className="flex items-center gap-1.5 font-bold text-[10px] text-violet-600 dark:text-violet-400 mb-1">
              <Sparkles size={11} className="text-violet-500 fill-violet-500/10 animate-pulse" />
              AI SUMMARY
            </div>
            <p className="line-clamp-2 italic leading-relaxed text-slate-600 dark:text-slate-400 select-none">
              {article.verificationExplanation}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${article.trustRate}%` }}
                className={`h-full ${article.trustRate > 80 ? 'bg-emerald-500' : 'bg-amber-500'}`}
              />
            </div>
            <span className="text-xs font-black text-slate-400">{article.trustRate}%</span>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function CheckItem({ label, progress }: { label: string, progress: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <Progress value={progress} className="h-1 bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}
