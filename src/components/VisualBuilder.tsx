"use client";

import { useState, useTransition } from "react";
import { LayoutItem } from "@/lib/db";
import { simulateCMSLayoutUpdate } from "@/app/actions";
import { GripVertical, Save, RefreshCw, EyeOff, Eye } from "lucide-react";

export default function VisualBuilder({ initialLayout }: { initialLayout: LayoutItem[] }) {
  const [layout, setLayout] = useState<LayoutItem[]>(initialLayout);
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(true);

  const moveItem = (index: number, direction: 'up' | 'down') => {
    const newLayout = [...layout];
    if (direction === 'up' && index > 0) {
      [newLayout[index - 1], newLayout[index]] = [newLayout[index], newLayout[index - 1]];
    } else if (direction === 'down' && index < newLayout.length - 1) {
      [newLayout[index + 1], newLayout[index]] = [newLayout[index], newLayout[index + 1]];
    }
    setLayout(newLayout);
  };

  const handleSave = () => {
    startTransition(async () => {
      await simulateCMSLayoutUpdate(layout);
    });
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 bg-white text-black p-3 rounded-full shadow-lg hover:scale-105 transition-transform"
      >
        <Eye className="w-5 h-5" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 w-80 bg-black/90 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-2xl text-sm">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-white flex items-center gap-2">
          CMS Visual Builder
          <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-full border border-blue-500/30">Admin</span>
        </h3>
        <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white">
          <EyeOff className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-2 mb-4">
        {layout.map((item, index) => (
          <div key={item.id} className="flex items-center justify-between bg-white/5 p-3 rounded-lg border border-white/5">
            <div className="flex items-center gap-3">
              <GripVertical className="w-4 h-4 text-white/30" />
              <span className="font-medium text-white/90">{item.type}</span>
            </div>
            <div className="flex gap-1">
              <button 
                onClick={() => moveItem(index, 'up')}
                disabled={index === 0}
                className="p-1 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ↑
              </button>
              <button 
                onClick={() => moveItem(index, 'down')}
                disabled={index === layout.length - 1}
                className="p-1 text-white/50 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                ↓
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <button 
        onClick={handleSave}
        disabled={isPending}
        className="w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
      >
        {isPending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {isPending ? "Publishing..." : "Publish Layout"}
      </button>
      <p className="text-white/40 text-xs text-center mt-3">
        Saves to JSON & revalidates ISR cache instantly.
      </p>
    </div>
  );
}
