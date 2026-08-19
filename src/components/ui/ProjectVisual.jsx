import {
  Car, Mic, FileText, Hand, Radar, HeartPulse, Compass, AudioWaveform, Leaf,
} from 'lucide-react';

const sceneMap = {
  1: { Icon: Car, accent: '#fff' },
  2: { Icon: Mic, accent: '#fff' },
  3: { Icon: FileText, accent: '#fff' },
  4: { Icon: Hand, accent: '#fff' },
  5: { Icon: Radar, accent: '#fff' },
  6: { Icon: HeartPulse, accent: '#fff' },
  7: { Icon: Compass, accent: '#fff' },
  8: { Icon: AudioWaveform, accent: '#fff' },
  9: { Icon: Leaf, accent: '#fff' },
};

/**
 * A distinctive icon-based scene used as a project card's visual header,
 * standing in for a themed background image without relying on external photos.
 */
export default function ProjectVisual({ id }) {
  const scene = sceneMap[id] || { Icon: Compass };
  const { Icon } = scene;

  return (
    <div className="absolute inset-0 flex items-center justify-end pr-4 overflow-hidden pointer-events-none">
      {/* Large watermark icon */}
      <Icon
        size={128}
        strokeWidth={1.1}
        className="text-white/25 -mr-4 -mt-2"
        style={{ filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.12))' }}
      />
      {/* Foreground crisp icon badge */}
      <div className="absolute left-6 bottom-6 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
        <Icon size={26} className="text-white" strokeWidth={1.8} />
      </div>
      {/* Decorative dots */}
      <span className="absolute top-5 right-16 w-1.5 h-1.5 rounded-full bg-white/50" />
      <span className="absolute top-10 right-28 w-1 h-1 rounded-full bg-white/40" />
      <span className="absolute bottom-10 right-10 w-1 h-1 rounded-full bg-white/40" />
    </div>
  );
}
