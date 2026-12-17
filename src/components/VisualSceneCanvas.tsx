import { useState } from 'react';
import { Eye } from 'lucide-react';
import type { ObservationScene, VisualSvgElement } from '../types/neurocore';

function renderSvgElement(el: VisualSvgElement, index: number) {
  const cx = el.x * 4;
  const cy = el.y * 2.6;

  switch (el.kind) {
    case 'clock': {
      const hourAngle = (((el.hour ?? 10) % 12) + (el.minute ?? 0) / 60) * 30 - 90;
      const minAngle = (el.minute ?? 10) * 6 - 90;
      const hx = cx + Math.cos((hourAngle * Math.PI) / 180) * 11;
      const hy = cy + Math.sin((hourAngle * Math.PI) / 180) * 11;
      const mx = cx + Math.cos((minAngle * Math.PI) / 180) * 16;
      const my = cy + Math.sin((minAngle * Math.PI) / 180) * 16;
      return (
        <g key={index}>
          <circle cx={cx} cy={cy} r={22} fill="#0F172A" stroke={el.color} strokeWidth="3" />
          <circle cx={cx} cy={cy} r={18} fill="#F8FAFC" />
          <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          <line x1={cx} y1={cy} x2={mx} y2={my} stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={2.2} fill="#0F172A" />
        </g>
      );
    }
    case 'sign':
      return (
        <g key={index}>
          <rect x={cx - 56} y={cy - 15} width={112} height={30} rx={6} fill="#0F172A" stroke={el.color} strokeWidth="2" />
          <text
            x={cx}
            y={cy + 4}
            textAnchor="middle"
            fill={el.color}
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {el.label ?? 'NOTICE'}
          </text>
        </g>
      );
    case 'table':
      return (
        <g key={index}>
          <rect x={cx - 140} y={cy - 18} width={280} height={14} rx={4} fill={el.color} stroke="#64748B" strokeWidth="1" />
          <rect x={cx - 120} y={cy - 4} width={12} height={46} fill="#1E293B" />
          <rect x={cx + 108} y={cy - 4} width={12} height={46} fill="#1E293B" />
        </g>
      );
    case 'chair':
      return (
        <g key={index}>
          <rect x={cx - 16} y={cy - 30} width={32} height={22} rx={4} fill={el.color} stroke="#94A3B8" strokeWidth="1" />
          <rect x={cx - 18} y={cy - 8} width={36} height={8} rx={2} fill={el.color} />
          <line x1={cx - 12} y1={cy} x2={cx - 12} y2={cy + 22} stroke="#94A3B8" strokeWidth="2.5" />
          <line x1={cx + 12} y1={cy} x2={cx + 12} y2={cy + 22} stroke="#94A3B8" strokeWidth="2.5" />
        </g>
      );
    case 'lamp':
      return (
        <g key={index}>
          <polygon points={`${cx - 16},${cy - 8} ${cx + 16},${cy - 8} ${cx + 10},${cy - 24} ${cx - 10},${cy - 24}`} fill={el.color} />
          <line x1={cx} y1={cy - 8} x2={cx} y2={cy + 14} stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x={cx - 12} y={cy + 14} width={24} height={5} rx={2} fill="#94A3B8" />
        </g>
      );
    case 'book': {
      const count = el.count ?? 1;
      return (
        <g key={index}>
          {Array.from({ length: count }).map((_, bIdx) => (
            <rect
              key={bIdx}
              x={cx - 20}
              y={cy + 10 - bIdx * 8}
              width={40}
              height={7}
              rx={1.5}
              fill={el.color}
              stroke="#0F172A"
              strokeWidth="1"
            />
          ))}
        </g>
      );
    }
    case 'folder': {
      const count = el.count ?? 1;
      return (
        <g key={index}>
          {Array.from({ length: count }).map((_, fIdx) => (
            <g key={fIdx} transform={`translate(0, ${-fIdx * 6})`}>
              <rect x={cx - 20} y={cy + 6} width={40} height={8} rx={2} fill={el.color} stroke="#0F172A" strokeWidth="1" />
              <rect x={cx - 20} y={cy + 2} width={14} height={5} rx={1} fill={el.color} />
            </g>
          ))}
        </g>
      );
    }
    case 'mug':
      return (
        <g key={index}>
          <rect x={cx - 10} y={cy - 2} width={20} height={18} rx={3} fill={el.color} />
          <path d={`M ${cx + 10} ${cy + 2} C ${cx + 18} ${cy + 2}, ${cx + 18} ${cy + 12}, ${cx + 10} ${cy + 12}`} fill="none" stroke={el.color} strokeWidth="2.5" />
        </g>
      );
    case 'laptop':
      return (
        <g key={index}>
          <rect x={cx - 22} y={cy - 10} width={44} height={22} rx={3} fill="#1E293B" stroke={el.color} strokeWidth="2" />
          <rect x={cx - 26} y={cy + 12} width={52} height={4} rx={2} fill={el.color} />
        </g>
      );
    case 'bag':
      return (
        <g key={index}>
          <rect x={cx - 18} y={cy - 10} width={36} height={28} rx={4} fill={el.color} stroke="#0F172A" strokeWidth="1.5" />
          <path d={`M ${cx - 8} ${cy - 10} V ${cy - 17} H ${cx + 8} V ${cy - 10}`} fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
        </g>
      );
    case 'plant':
      return (
        <g key={index}>
          <polygon points={`${cx - 12},${cy + 4} ${cx + 12},${cy + 4} ${cx + 9},${cy + 24} ${cx - 9},${cy + 24}`} fill="#B45309" />
          <ellipse cx={cx - 7} cy={cy - 4} rx={7} ry={12} fill={el.color} transform={`rotate(-20 ${cx - 7} ${cy - 4})`} />
          <ellipse cx={cx + 7} cy={cy - 4} rx={7} ry={12} fill={el.color} transform={`rotate(20 ${cx + 7} ${cy - 4})`} />
          <ellipse cx={cx} cy={cy - 8} rx={6} ry={14} fill={el.color} />
        </g>
      );
    case 'key': {
      const count = el.count ?? 1;
      return (
        <g key={index}>
          {Array.from({ length: count }).map((_, kIdx) => {
            const kx = cx - ((count - 1) * 12) / 2 + kIdx * 12;
            return (
              <g key={kIdx}>
                <circle cx={kx} cy={cy} r={4} fill="none" stroke={el.color} strokeWidth="2" />
                <line x1={kx} y1={cy + 4} x2={kx} y2={cy + 14} stroke={el.color} strokeWidth="2" />
                <line x1={kx} y1={cy + 11} x2={kx + 4} y2={cy + 11} stroke={el.color} strokeWidth="2" />
              </g>
            );
          })}
        </g>
      );
    }
    case 'bottle': {
      const count = el.count ?? 1;
      return (
        <g key={index}>
          {Array.from({ length: count }).map((_, btIdx) => {
            const bx = cx - ((count - 1) * 18) / 2 + btIdx * 18;
            return (
              <g key={btIdx}>
                <rect x={bx - 6} y={cy - 4} width={12} height={22} rx={2} fill={el.color} stroke="#0F172A" strokeWidth="1" />
                <rect x={bx - 3} y={cy - 10} width={6} height={6} rx={1} fill="#E2E8F0" />
              </g>
            );
          })}
        </g>
      );
    }
    case 'phone':
      return (
        <g key={index}>
          <rect x={cx - 8} y={cy - 4} width={16} height={26} rx={3} fill={el.color} stroke="#0F172A" strokeWidth="1.5" />
          <rect x={cx - 6} y={cy - 1} width={12} height={18} rx={1} fill="#0F172A" />
        </g>
      );
    case 'umbrella':
      return (
        <g key={index}>
          <line x1={cx} y1={cy - 28} x2={cx} y2={cy + 20} stroke="#E2E8F0" strokeWidth="2.5" />
          <path d={`M ${cx - 18} ${cy - 10} Q ${cx} ${cy - 34} ${cx + 18} ${cy - 10} Z`} fill={el.color} />
          <path d={`M ${cx} ${cy + 20} A 4 4 0 0 0 ${cx + 8} ${cy + 20}`} fill="none" stroke="#E2E8F0" strokeWidth="2.5" />
        </g>
      );
    case 'frame':
      return (
        <g key={index}>
          <rect x={cx - 26} y={cy - 18} width={52} height={36} rx={2} fill="#1E293B" stroke={el.color} strokeWidth="2.5" />
          <circle cx={cx - 8} cy={cy - 4} r={5} fill="#F59E0B" />
          <polygon points={`${cx - 20},${cy + 12} ${cx - 2},${cy - 4} ${cx + 14},${cy + 12}`} fill="#334155" />
          <polygon points={`${cx - 2},${cy + 12} ${cx + 10},${cy} ${cx + 22},${cy + 12}`} fill="#475569" />
        </g>
      );
    default:
      return null;
  }
}

export function VisualSceneCanvas({ scene }: { scene: ObservationScene }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (scene.imageUrl && !imgFailed) {
    return (
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0F17]">
        <img
          src={scene.imageUrl}
          alt={scene.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-200">
          <span className="font-medium">{scene.title}</span>
          <span className="text-slate-300">Scan every detail carefully</span>
        </div>
      </div>
    );
  }

  if (scene.svgScene) {
    const { wallColor, floorColor, roomName, elements } = scene.svgScene;
    return (
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0F17]">
        <svg viewBox="0 0 400 260" className="w-full h-full" role="img" aria-label={scene.title}>
          <rect x="0" y="0" width="400" height="190" fill={wallColor} />
          <rect x="0" y="190" width="400" height="70" fill={floorColor} />
          <line x1="0" y1="190" x2="400" y2="190" stroke="#334155" strokeWidth="1.5" />
          <text x="14" y="20" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
            {roomName.toUpperCase()}
          </text>
          {elements.map((el, i) => renderSvgElement(el, i))}
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] rounded-2xl border border-slate-800 bg-[#131924] flex flex-col items-center justify-center p-6 text-center gap-3">
      <Eye className="w-10 h-10 text-cyan-400" />
      <p className="text-base font-semibold text-slate-100">{scene.title}</p>
      <p className="text-sm text-slate-400 max-w-sm">{scene.settingDescription}</p>
    </div>
  );
}
