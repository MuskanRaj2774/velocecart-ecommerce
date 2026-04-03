"use client";

import { useState, useEffect, useTransition } from "react";
import { LayoutItem, StoreContent } from "@/lib/db";
import { simulateCMSLayoutUpdate } from "@/app/actions";
import { getLayout, getContent } from "@/lib/db"; // we can't directly read in client without server action, wait I'll use a hack or just fetch.
import { GripVertical, Save, RefreshCw, Smartphone, Monitor } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableAdminItem({ item }: { item: LayoutItem }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-4 rounded-xl shadow-lg cursor-grab active:cursor-grabbing hover:bg-zinc-800 transition-colors">
      <GripVertical className="w-5 h-5 text-zinc-500" />
      <span className="font-semibold text-white tracking-wide">{item.type}</span>
    </div>
  );
}

export default function AdminBuilder() {
  const [layout, setLayout] = useState<LayoutItem[]>([]);
  const [content, setContent] = useState<StoreContent>({ heroTitle: "", heroSubtitle: "" });
  const [isPending, startTransition] = useTransition();
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [loaded, setLoaded] = useState(false);

  // Note: in a real app, this would be passed as initial data from a layout server component.
  useEffect(() => {
    fetch('/api/admin-data').then(r => r.json()).then(data => {
      if (data.layout) setLayout(data.layout);
      if (data.content) setContent(data.content);
      setLoaded(true);
    }).catch(() => {
      // Stub if no API route is built
      setLayout([
        { id: "hero", type: "HeroSection" },
        { id: "countdown", type: "SalesCountdown" },
        { id: "ai-stylist", type: "StylingAssistant" },
        { id: "featured", type: "FeaturedProducts" },
        { id: "newsletter", type: "NewsletterSection" }
      ]);
      setContent({ 
        heroTitle: "The sound of tomorrow.", 
        heroSubtitle: "Experience transcendence with the world's most advanced spatial audio technology." 
      });
      setLoaded(true);
    });
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      setLayout((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleSave = () => {
    startTransition(async () => {
      await simulateCMSLayoutUpdate(layout, content);
      // Reload iframe instantly
      const iframe = document.getElementById("preview-frame") as HTMLIFrameElement;
      if (iframe) iframe.src = iframe.src;
    });
  };

  if (!loaded) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading Admin...</div>;

  return (
    <div className="h-screen w-full bg-[#0a0a0a] text-white flex overflow-hidden font-sans selection:bg-blue-500/30">
      
      {/* Left Sidebar: Controls */}
      <div className="w-[400px] flex-shrink-0 border-r border-white/5 bg-[#111] flex flex-col h-full shadow-2xl z-10">
        <div className="p-6 border-b border-white/5">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">VeloceCart Admin</h1>
          <p className="text-sm text-zinc-400 mt-1">Visual Layout Editor</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-10 custom-scrollbar">
          
          {/* Editor: Content */}
          <section>
            <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Edit Hero Content</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Hero Title</label>
                <input 
                  type="text" 
                  value={content.heroTitle} 
                  onChange={(e) => setContent({...content, heroTitle: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm focus:border-blue-500 focus:outline-none transition-colors text-white" 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1">Hero Subtitle</label>
                <textarea 
                  value={content.heroSubtitle} 
                  onChange={(e) => setContent({...content, heroSubtitle: e.target.value})}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-sm focus:border-blue-500 focus:outline-none transition-colors h-24 text-white" 
                />
              </div>
            </div>
          </section>

          {/* Editor: Drag and drop layout */}
          <section>
            <h2 className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-4">Drag-and-Drop Modules</h2>
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={layout.map(i => i.id)} strategy={verticalListSortingStrategy}>
                <div className="flex flex-col gap-3">
                  {layout.map((item) => (
                    <SortableAdminItem key={item.id} item={item} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </section>

        </div>

        <div className="p-6 border-t border-white/5 bg-[#111]">
          <button 
            onClick={handleSave}
            disabled={isPending}
            className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-500 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPending ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
            {isPending ? "Publishing to Edge..." : "Publish Changes"}
          </button>
        </div>
      </div>

      {/* Right Pane: Live Workspace Preview */}
      <div className="flex-1 bg-black flex flex-col relative overflow-hidden">
        <div className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-[#0a0a0a]">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800">
            <button 
              onClick={() => setViewMode("desktop")}
              className={`p-2 rounded-md transition-all ${viewMode === "desktop" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              <Monitor className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode("mobile")}
               className={`p-2 rounded-md transition-all ${viewMode === "mobile" ? "bg-zinc-800 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
            >
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden p-8 flex justify-center items-start bg-zinc-950/50 relative">
          {/* Subtle grid background for the canvas */}
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none mix-blend-overlay"></div>
          
          <div className={`h-full bg-white transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] rounded-2xl overflow-hidden shadow-2xl border border-white/10 ${viewMode === "desktop" ? "w-full max-w-[1400px]" : "w-[375px]"}`}>
            <iframe 
              id="preview-frame"
              src="/" 
              className="w-full h-full border-none"
              title="VeloceCart Preview"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
