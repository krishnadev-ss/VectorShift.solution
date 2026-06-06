// fields.js
// Small, styled, controlled form controls used inside nodes.
// Each field keeps local state and mirrors the value into the global
// store so the pipeline payload sent to the backend stays in sync.

import { useState } from 'react';
import { useStore } from '../store';

const useField = (nodeId, fieldName, initialValue) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [value, setValue] = useState(initialValue);

  const onChange = (next) => {
    setValue(next);
    if (nodeId && fieldName) {
      updateNodeField(nodeId, fieldName, next);
    }
  };

  return [value, onChange];
};

export const LabeledField = ({ label, children }) => (
  <label className="vs-field">
    {label && <span className="vs-field__label">{label}</span>}
    {children}
  </label>
);

export const TextField = ({ nodeId, fieldName, label, initialValue = '', placeholder }) => {
  const [value, onChange] = useField(nodeId, fieldName, initialValue);
  return (
    <LabeledField label={label}>
      <input
        className="vs-input"
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </LabeledField>
  );
};

export const NumberField = ({ nodeId, fieldName, label, initialValue = 0, min, max, step }) => {
  const [value, onChange] = useField(nodeId, fieldName, initialValue);
  return (
    <LabeledField label={label}>
      <input
        className="vs-input"
        type="number"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value)}
      />
    </LabeledField>
  );
};

export const SelectField = ({ nodeId, fieldName, label, initialValue, options = [] }) => {
  const [value, onChange] = useField(nodeId, fieldName, initialValue ?? options[0]?.value);
  return (
    <LabeledField label={label}>
      <select
        className="vs-input vs-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </LabeledField>
  );
};

export const TextAreaField = ({ nodeId, fieldName, label, initialValue = '', placeholder, rows = 3 }) => {
  const [value, onChange] = useField(nodeId, fieldName, initialValue);
  return (
    <LabeledField label={label}>
      <textarea
        className="vs-input vs-textarea"
        value={value}
        rows={rows}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </LabeledField>
  );
};
