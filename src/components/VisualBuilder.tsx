"use client";

import { useState, useTransition } from "react";
import { LayoutItem } from "@/lib/db";
import { simulateCMSLayoutUpdate } from "@/app/actions";
import { GripVertical, Save, RefreshCw, EyeOff, Eye } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

function SortableComponentItem({ item }: { item: LayoutItem }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners} 
      className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5 shadow-md cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors"
    >
      <GripVertical className="w-4 h-4 text-white/40" />
      <span className="font-medium text-white/90 text-sm tracking-wide">{item.type}</span>
    </div>
  );
}

export default function VisualBuilder({ initialLayout }: { initialLayout: LayoutItem[] }) {
  const [layout, setLayout] = useState<LayoutItem[]>(initialLayout);
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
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
      await simulateCMSLayoutUpdate(layout);
    });
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 bg-white text-black p-4 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:scale-110 transition-transform flex items-center justify-center"
      >
        <Eye className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-50 w-80 bg-black/80 backdrop-blur-3xl border border-white/10 p-5 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.8)] text-sm">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-white flex items-center gap-2">
          CMS Visual Builder
          <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-full border border-blue-500/30 font-bold uppercase tracking-widest">Admin</span>
        </h3>
        <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white transition-colors">
          <EyeOff className="w-5 h-5" />
        </button>
      </div>
      
      <div className="mb-6">
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={layout.map(i => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2">
              {layout.map((item) => (
                <SortableComponentItem key={item.id} item={item} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
      
      <button 
        onClick={handleSave}
        disabled={isPending}
        className="w-full bg-white text-black font-semibold py-3 rounded-xl hover:bg-white/90 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
      >
        {isPending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        {isPending ? "Publishing..." : "Publish Layout"}
      </button>
      <p className="text-white/30 text-xs text-center mt-3 leading-relaxed">
        Drag rows to reorder. Saves to JSON & revalidates ISR cache instantly.
      </p>
    </div>
  );
}
