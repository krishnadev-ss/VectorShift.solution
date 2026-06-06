// filterNode.js

import { BaseNode, Position } from './BaseNode';
import { SelectField, TextField } from './fields';

export const FilterNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Filter"
    icon={'\u2261'}
    accent="#14b8a6"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-input`, label: 'in' },
      { type: 'source', position: Position.Right, id: `${id}-pass`, label: 'pass' },
      { type: 'source', position: Position.Right, id: `${id}-fail`, label: 'fail' },
    ]}
  >
    <SelectField
      nodeId={id}
      fieldName="condition"
      label="Condition"
      initialValue={data?.condition || 'contains'}
      options={[
        { value: 'contains', label: 'Contains' },
        { value: 'equals', label: 'Equals' },
        { value: 'startsWith', label: 'Starts with' },
        { value: 'matches', label: 'Matches regex' },
      ]}
    />
    <TextField
      nodeId={id}
      fieldName="value"
      label="Value"
      initialValue={data?.value || ''}
      placeholder="e.g. error"
    />
  </BaseNode>
);
