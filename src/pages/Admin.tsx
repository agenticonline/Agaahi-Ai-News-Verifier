import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, Plus, RefreshCw, Edit2, Trash2, Save, Globe, Youtube, Settings, LayoutDashboard } from 'lucide-react';
import { COUNTRIES } from '@/lib/countries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

export default function Admin() {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeView, setActiveView] = useState("manage-news");

  useEffect(() => {
    const isAdminAuthenticated = sessionStorage.getItem('agaahi-admin') === 'true';
    if (!isAdminAuthenticated) {
      navigate('/admin-login');
    } else {
      setIsAdmin(true);
    }
  }, [navigate]);

  if (!isAdmin) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-rose-600">Agaahi Admin Panel</h1>
          <p className="text-slate-500 dark:text-slate-400">System control and manual news override override capabilities.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl" onClick={() => navigate('/')}>
            <LayoutDashboard size={18} className="mr-2" /> Exit to UX
          </Button>
          <Button variant="destructive" className="rounded-xl" onClick={() => { sessionStorage.removeItem('agaahi-admin'); navigate('/'); }}>
            Log out Securely
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-1 space-y-2">
          <NavBtn active={activeView === 'manage-news'} onClick={() => setActiveView('manage-news')} icon={Database} label="Content Management" />
          <NavBtn active={activeView === 'youtube-sync'} onClick={() => setActiveView('youtube-sync')} icon={Youtube} label="Video Sync" />
          <NavBtn active={activeView === 'system-stats'} onClick={() => setActiveView('system-stats')} icon={RefreshCw} label="Cache & Performance" />
          <NavBtn active={activeView === 'settings'} onClick={() => setActiveView('settings')} icon={Settings} label="Global Variables" />
        </aside>

        {/* Content Area */}
        <main className="lg:col-span-3">
          {activeView === 'manage-news' && <ManageNews />}
          {activeView === 'youtube-sync' && <VideoSync />}
          {activeView !== 'manage-news' && activeView !== 'youtube-sync' && (
             <Card className="border-dashed border-2 p-20 flex flex-col items-center justify-center">
                <RefreshCw size={48} className="animate-spin text-slate-200 mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Section Under Construction</p>
             </Card>
          )}
        </main>
      </div>
    </div>
  );
}

function NavBtn({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
        active 
          ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/20' 
          : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent hover:border-slate-200 dark:hover:border-slate-800'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}

function ManageNews() {
  return (
    <Card className="border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
      <CardHeader className="bg-slate-50 dark:bg-slate-900/50 p-6 flex flex-row items-center justify-between border-b border-slate-200 dark:border-slate-800">
        <div>
          <CardTitle>Manual Content Override</CardTitle>
          <CardDescription>Inject or modify breaking news cards across countries.</CardDescription>
        </div>
        <Button className="bg-rose-600 hover:bg-rose-700">
          <Plus size={18} className="mr-2" /> Add News Card
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent bg-slate-50/50 dark:bg-slate-900/20">
              <TableHead className="w-[100px]">Status</TableHead>
              <TableHead>Headline</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Region</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[
              { status: 'LIVE', title: 'Global Tech Expo 2024 Starts', channel: 'Tech News', region: 'US' },
              { status: 'DRAFT', title: 'Climate Policy Update Draft', channel: 'Sky News', region: 'UK' },
              { status: 'LIVE', title: 'New Economic Policy Announcement', channel: 'CNN', region: 'US' },
            ].map((news, i) => (
              <TableRow key={i} className="group">
                <TableCell>
                  <Badge className={news.status === 'LIVE' ? 'bg-rose-600' : 'bg-slate-500'}>{news.status}</Badge>
                </TableCell>
                <TableCell className="font-bold">{news.title}</TableCell>
                <TableCell className="text-slate-500">{news.channel}</TableCell>
                <TableCell className="text-slate-500">{news.region}</TableCell>
                <TableCell className="text-right flex items-center justify-end gap-2">
                  <Button variant="ghost" size="icon" className="hover:bg-sky-500/10 hover:text-sky-500 rounded-lg"><Edit2 size={16} /></Button>
                  <Button variant="ghost" size="icon" className="hover:bg-rose-500/10 hover:text-rose-500 rounded-lg"><Trash2 size={16} /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function VideoSync() {
  const [autoUpdate, setAutoUpdate] = useState(() => {
    return localStorage.getItem("agaahi_auto_update_enabled") !== "false";
  });
  
  const [embeds, setEmbeds] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem("agaahi_admin_embeds");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [videoId, setVideoId] = useState("");
  const [channel, setChannel] = useState("CNN");
  const [thumbnail, setThumbnail] = useState("");
  const [msg, setMsg] = useState("");

  const handleToggleAutoUpdate = () => {
    const newValue = !autoUpdate;
    setAutoUpdate(newValue);
    localStorage.setItem("agaahi_auto_update_enabled", String(newValue));
    // Dispatch storage event so other open tabs sync state instantly
    window.dispatchEvent(new Event('storage'));
  };

  const handleAddEmbed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !videoId) {
      setMsg("Please specify both video title and YouTube video URL or ID.");
      return;
    }

    // Extract video ID from URL or leave as is if already a code
    let parsedId = videoId.trim();
    if (parsedId.includes("v=")) {
      const parts = parsedId.split("v=");
      if (parts[1]) {
        parsedId = parts[1].split("&")[0];
      }
    } else if (parsedId.includes("youtu.be/")) {
      const parts = parsedId.split("youtu.be/");
      if (parts[1]) {
        parsedId = parts[1].split("?")[0];
      }
    }

    const newEmbed = {
      id: parsedId,
      title: title.trim(),
      channel: channel,
      thumbnail: thumbnail.trim() || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&q=80"
    };

    const updatedEmbeds = [newEmbed, ...embeds];
    setEmbeds(updatedEmbeds);
    localStorage.setItem("agaahi_admin_embeds", JSON.stringify(updatedEmbeds));
    window.dispatchEvent(new Event('storage'));

    setTitle("");
    setVideoId("");
    setThumbnail("");
    setMsg("Successfully auto-embedded YouTube video stream into active news index!");
    setTimeout(() => setMsg(""), 5000);
  };

  const handleDeleteEmbed = (id: string) => {
    const updatedEmbeds = embeds.filter(e => e.id !== id);
    setEmbeds(updatedEmbeds);
    localStorage.setItem("agaahi_admin_embeds", JSON.stringify(updatedEmbeds));
    window.dispatchEvent(new Event('storage'));
    setMsg("Removed custom embedded YouTube video.");
    setTimeout(() => setMsg(""), 3000);
  };

  const handleLoadPreset = (preset: any) => {
    setTitle(preset.title);
    setVideoId(preset.id);
    setChannel(preset.channel);
    setThumbnail(preset.thumbnail);
    setMsg(`Loaded preset template: "${preset.title.slice(0, 32)}..."`);
    setTimeout(() => setMsg(""), 3000);
  };

  const presets = [
    {
      title: "BREAKING: Global Intel Logs Zero-Day Healthcare Grid Influx",
      id: "dQw4w9WgXcQ",
      channel: "Al Jazeera",
      thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80"
    },
    {
      title: "LIVE STREAM: Consolidated Maritime Summit Finalizes Tariff Slashing",
      id: "9bZkp7q19f0",
      channel: "Sky News",
      thumbnail: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&q=80"
    },
    {
      title: "TECH WATCH: Atmospheric Carbon Capturing Scaled In Subzero Climates",
      id: "jNQXAC9IVRw",
      channel: "CNN",
      thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80"
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <CardHeader className="bg-rose-600/5 p-8 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
             <CardTitle className="flex items-center gap-2 underline underline-offset-8 decoration-rose-500">
               <Youtube size={24} className="text-rose-600" /> YouTube Auto-Embed Controls
             </CardTitle>
             <CardDescription>Configure global state and dynamically inject customized YouTube video feeds into the live user platform.</CardDescription>
          </div>
          <div className="flex items-center gap-2 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-2.5 shadow-sm shrink-0">
             <div className="flex flex-col text-left mr-3">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Global Polls</span>
               <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{autoUpdate ? "Auto-Embed Live" : "Polling Offline"}</span>
             </div>
             <Button 
               size="sm"
               onClick={handleToggleAutoUpdate} 
               className={`rounded-xl px-4 py-2 font-black text-xs transition-colors ${
                 autoUpdate 
                   ? "bg-emerald-600 hover:bg-emerald-700 text-white" 
                   : "bg-slate-500 hover:bg-slate-600 text-white"
               }`}
             >
               {autoUpdate ? "Active" : "Disabled"}
             </Button>
          </div>
        </CardHeader>

        <CardContent className="p-8 space-y-8">
          {msg && (
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 p-4 rounded-xl text-xs font-bold leading-relaxed flex items-center gap-2 animate-pulse">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
              {msg}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Embed form */}
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 border-b border-slate-150 dark:border-slate-800 pb-2 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                Forge New Auto-Embed News Item
              </h3>

              <form onSubmit={handleAddEmbed} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Video Headline</label>
                  <Input 
                    placeholder="e.g. BREAKING: Geopolitical Summit Reaches Green-Energy Consensus" 
                    value={title} 
                    onChange={e => setTitle(e.target.value)}
                    className="h-10 text-xs font-bold rounded-xl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">YouTube Video ID or URL</label>
                    <Input 
                      placeholder="e.g. dQw4w9WgXcQ" 
                      value={videoId} 
                      onChange={e => setVideoId(e.target.value)}
                      className="h-10 text-xs font-mono rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Associate News Broadcaster</label>
                    <select
                      value={channel}
                      onChange={e => setChannel(e.target.value)}
                      className="flex h-10 w-full items-center justify-between rounded-xl border border-input bg-transparent px-3 py-2 text-xs font-semibold shadow-sm outline-none outline-offset-1 focus:ring-1 focus:ring-rose-500 dark:bg-slate-950 dark:border-slate-800"
                    >
                      {["CNN", "BBC News", "Al Jazeera", "Sky News", "Tech News", "Associated Press"].map(c => (
                        <option key={c} value={c} className="bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Custom Graphic / Thumbnail Unsplash URL (Optional)</label>
                  <Input 
                    placeholder="Leave blank for an elegant matching placeholder thumbnail" 
                    value={thumbnail} 
                    onChange={e => setThumbnail(e.target.value)}
                    className="h-10 text-xs font-medium rounded-xl text-slate-500"
                  />
                </div>

                <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 font-extrabold text-xs h-10 rounded-xl flex items-center justify-center gap-1.5 shadow-lg shadow-rose-600/15">
                  <Plus size={14} /> Queue & Deploy Auto-Embed Feed
                </Button>
              </form>
            </div>

            {/* Quick Presets / Templates */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 border-b border-slate-150 dark:border-slate-800 pb-2">
                Administrative Templates
              </h3>
              <p className="text-[11px] text-slate-400 leading-normal">
                Click any pre-configured payload below to load preset metadata instantly before publishing:
              </p>

              <div className="space-y-2.5">
                {presets.map((preset, i) => (
                  <div 
                    key={i} 
                    onClick={() => handleLoadPreset(preset)}
                    className="cursor-pointer group p-3 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/10 hover:border-rose-400 dark:hover:border-rose-900/40 hover:bg-slate-100/40 dark:hover:bg-slate-900/30 transition-all flex items-start gap-2.5"
                  >
                    <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 border border-slate-200/50 dark:border-slate-800/50 bg-slate-200">
                      <img src={preset.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold leading-snug line-clamp-2 text-slate-700 dark:text-slate-300 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">{preset.title}</h4>
                      <span className="text-[9px] font-black uppercase text-slate-400 mt-1 block">{preset.channel} • ID: {preset.id}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active custom embeds list */}
          <div className="pt-6 border-t border-slate-150 dark:border-slate-800 space-y-4">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 flex items-center justify-between">
              <span>Active Overriding Auto-Embeds ({embeds.length})</span>
              {embeds.length > 0 && (
                <Button 
                  onClick={() => {
                    setEmbeds([]);
                    localStorage.removeItem("agaahi_admin_embeds");
                    window.dispatchEvent(new Event('storage'));
                    setMsg("Purged all active overrides.");
                    setTimeout(() => setMsg(""), 3000);
                  }}
                  variant="ghost" 
                  className="text-xs text-rose-500 hover:text-rose-600 p-0 h-auto font-black flex items-center gap-1"
                >
                  Clear All Overrides
                </Button>
              )}
            </h3>

            {embeds.length === 0 ? (
              <div className="border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-slate-400 flex flex-col items-center justify-center gap-2 bg-slate-50/30 dark:bg-slate-900/5">
                <Youtube size={32} className="text-slate-300" />
                <p className="text-xs font-extrabold">No administrative custom auto-embeds are active.</p>
                <p className="text-[11px] text-slate-400 max-w-xs leading-normal">
                  Injected videos display overlay alerts, notifications, and instant live synchronization triggers to users. Use preset templates above to get started.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {embeds.map((e, index) => (
                  <div key={index} className="flex gap-4 p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-950/40 relative shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-150 dark:border-slate-850 bg-slate-205">
                      <img src={e.thumbnail} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 line-clamp-2 leading-snug mb-1">{e.title}</h4>
                      <p className="text-[10px] text-slate-500 font-bold mb-1">{e.channel}</p>
                      <span className="text-[10px] font-mono select-all bg-slate-100 dark:bg-slate-900 px-1.5 py-0.5 rounded text-indigo-500 font-black">{e.id}</span>
                    </div>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      onClick={() => handleDeleteEmbed(e.id)}
                      className="absolute top-2 right-2 text-slate-400 hover:text-rose-600 rounded-xl"
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
