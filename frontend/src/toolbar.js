// toolbar.js

import { DraggableNode } from './draggableNode';

const NODES = [
  { type: 'customInput', label: 'Input', icon: '\u2192', accent: '#10b981' },
  { type: 'llm', label: 'LLM', icon: '\u2728', accent: '#8b5cf6' },
  { type: 'customOutput', label: 'Output', icon: '\u2190', accent: '#ef4444' },
  { type: 'text', label: 'Text', icon: '\u270E', accent: '#f59e0b' },
  { type: 'math', label: 'Math', icon: '\u00F7', accent: '#0ea5e9' },
  { type: 'filter', label: 'Filter', icon: '\u2261', accent: '#14b8a6' },
  { type: 'api', label: 'API', icon: '\u2601', accent: '#3b82f6' },
  { type: 'delay', label: 'Delay', icon: '\u23F1', accent: '#a855f7' },
  { type: 'note', label: 'Note', icon: '\u270E', accent: '#eab308' },
];

export const PipelineToolbar = () => (
  <div className="vs-toolbar">
    <div className="vs-toolbar__brand">
      <span className="vs-toolbar__logo">VS</span>
      <div>
        <h1 className="vs-toolbar__title">VectorShift Pipeline Builder</h1>
        <p className="vs-toolbar__subtitle">Drag a node onto the canvas to start building</p>
      </div>
    </div>
    <div className="vs-toolbar__nodes">
      {NODES.map((node) => (
        <DraggableNode key={node.type} {...node} />
      ))}
    </div>
  </div>
);
