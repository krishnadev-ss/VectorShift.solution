// mathNode.js

import { BaseNode, Position } from './BaseNode';
import { SelectField } from './fields';

export const MathNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Math"
    icon={'\u00F7'}
    accent="#0ea5e9"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-a`, label: 'a' },
      { type: 'target', position: Position.Left, id: `${id}-b`, label: 'b' },
      { type: 'source', position: Position.Right, id: `${id}-result`, label: 'result' },
    ]}
  >
    <SelectField
      nodeId={id}
      fieldName="operation"
      label="Operation"
      initialValue={data?.operation || 'add'}
      options={[
        { value: 'add', label: 'Add (a + b)' },
        { value: 'subtract', label: 'Subtract (a - b)' },
        { value: 'multiply', label: 'Multiply (a \u00D7 b)' },
        { value: 'divide', label: 'Divide (a \u00F7 b)' },
      ]}
    />
  </BaseNode>
);
