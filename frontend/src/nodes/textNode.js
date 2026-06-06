// textNode.js

import { useMemo, useRef, useEffect, useState } from 'react';
import { BaseNode, Position } from './BaseNode';
import { LabeledField } from './fields';
import { useStore } from '../store';

// Matches {{ validJsVariableName }} with optional surrounding whitespace.
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVariables = (text) => {
  const found = new Set();
  let match;
  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    found.add(match[1]);
  }
  return [...found];
};

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [text, setText] = useState(data?.text ?? '{{input}}');
  const textareaRef = useRef(null);

  const variables = useMemo(() => extractVariables(text), [text]);

  // Grow the textarea (and therefore the node) to fit the content.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const handleChange = (e) => {
    const next = e.target.value;
    setText(next);
    updateNodeField(id, 'text', next);
  };

  const handles = [
    { type: 'source', position: Position.Right, id: `${id}-output` },
    ...variables.map((name) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-var-${name}`,
      label: name,
    })),
  ];

  // Roughly size the node width to the longest line for better readability.
  const longestLine = useMemo(
    () => text.split('\n').reduce((max, line) => Math.max(max, line.length), 0),
    [text]
  );
  const width = Math.min(420, Math.max(220, longestLine * 8 + 48));

  return (
    <BaseNode
      id={id}
      title="Text"
      icon={'\u270E'}
      accent="#f59e0b"
      handles={handles}
      style={{ width }}
    >
      <LabeledField label="Text">
        <textarea
          ref={textareaRef}
          className="vs-input vs-textarea vs-textarea--auto"
          value={text}
          onChange={handleChange}
          placeholder="Type text, use {{ variable }} to add inputs"
        />
      </LabeledField>
    </BaseNode>
  );
};
