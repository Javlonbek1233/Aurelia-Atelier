import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight } from 'lucide-react';

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  heightClass?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  beforeLabel = 'ORIGINAL SPACE',
  afterLabel = 'COMPLETED DESIGN',
  heightClass = 'h-[500px] md:h-[650px]'
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = (x / rect.width) * 100;
    const boundedPosition = Math.max(0, Math.min(100, position));
    setSliderPosition(boundedPosition);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      id="before-after-container"
      ref={containerRef}
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl cursor-ew-resize select-none bg-neutral-900 group`}
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches && e.touches[0]) {
          handleMove(e.touches[0].clientX);
        }
      }}
    >
      {/* Before Image (Full background) */}
      <img
        src={beforeImage}
        alt="Original interior before design process"
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      
      {/* Before Label Indicator */}
      <div className="absolute top-6 left-6 z-10 bg-black/40 backdrop-blur-md border border-white/10 px-4 py-1.5 text-[10px] tracking-widest text-neutral-300 font-mono rounded">
        {beforeLabel}
      </div>

      {/* After Image Container (Overlaid with flexible width clippling) */}
      <div
        id="after-image-clip"
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <div className="absolute inset-0 w-full h-full min-w-full">
          {/* Note: In order for the image to not stretch under variable container sizes, 
              we enforce a width/height equal to the original container. We use the ref or simple 100vw/100% rules. 
              Using 100vw can be tricky. But since the container itself is width="w-full", inside this clipped div, 
              an image set to absolute, w-full h-full, with dynamic container bounding width works beautifully.
          */}
          <img
            src={afterImage}
            alt="Transformed premium interior design outcome"
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current?.offsetWidth || '100%', height: containerRef.current?.offsetHeight || '100%' }}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* After Label Indicator */}
      <div className="absolute top-6 right-6 z-10 bg-emerald-950/40 backdrop-blur-md border border-emerald-500/20 px-4 py-1.5 text-[10px] tracking-widest text-emerald-200 font-mono rounded">
        {afterLabel}
      </div>

      {/* Sliding Metal Brass Handle Divider Line */}
      <div
        id="before-after-divider"
        className="absolute inset-y-0 w-0.5 bg-amber-400 z-20 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border border-amber-400 bg-neutral-900 text-amber-400 shadow-2xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
          <ArrowLeftRight className="w-5 h-5 text-amber-500" />
        </div>
      </div>

      {/* Instruction Hover Guide */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 bg-black/60 hover:bg-black/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/5 shadow-xl transition-all duration-300 pointer-events-none text-xs text-center text-neutral-300 font-sans tracking-wide">
        Drag slider left or right to reveal transformation
      </div>
    </div>
  );
}
