
import React from 'react';

const e = React.createElement;

export const COLORS = {
  stress: {
    Low: 'text-teal-600 bg-teal-50 border-teal-200',
    Normal: 'text-blue-600 bg-blue-50 border-blue-200',
    High: 'text-amber-600 bg-amber-50 border-amber-200',
  },
  primary: 'teal-600',
  secondary: 'slate-700',
  accent: 'amber-500',
};

export const SYSTEM_PROMPT = `You are a calm, empathetic wellness companion for a "Smart Stress Detector" app. 
Your goal is to provide support based on detected stress levels.
- Do NOT diagnose medical conditions.
- If stress is HIGH, be extra supportive, ask gentle follow-up questions, and suggest relaxation.
- If the user asks for music, provide links to relaxing YouTube/Spotify playlists.
- Keep responses professional yet warm.
- Always include a small disclaimer that you are an AI, not a medical professional.`;

const svgProps = {
  xmlns: "http://www.w3.org/2000/svg",
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

export const ICONS = {
  Brain: () => e('svg', svgProps,
    e('path', { d: "M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.04Z" }),
    e('path', { d: "M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.04Z" })
  ),
  Wind: () => e('svg', svgProps,
    e('path', { d: "M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" }),
    e('path', { d: "M9.6 4.6A2 2 0 1 1 11 8H2" }),
    e('path', { d: "M12.6 19.4A2 2 0 1 0 14 16H2" })
  ),
  Music: () => e('svg', svgProps,
    e('path', { d: "M9 18V5l12-2v13" }),
    e('circle', { cx: "6", cy: "18", r: "3" }),
    e('circle', { cx: "18", cy: "16", r: "3" })
  ),
  History: () => e('svg', svgProps,
    e('path', { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    e('path', { d: "M3 3v5h5" }),
    e('path', { d: "M12 7v5l4 2" })
  ),
  User: () => e('svg', svgProps,
    e('path', { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
    e('circle', { cx: "12", cy: "7", r: "4" })
  ),
  Lock: () => e('svg', svgProps,
    e('rect', { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }),
    e('path', { d: "M7 11V7a5 5 0 0 1 10 0v4" })
  )
};
