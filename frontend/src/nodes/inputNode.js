// inputNode.js

import { BaseNode, Position } from './BaseNode';
import { TextField, SelectField } from './fields';

export const InputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Input"
    icon={'\u2192'}
    accent="#10b981"
    handles={[
      { type: 'source', position: Position.Right, id: `${id}-value` },
    ]}
  >
    <TextField
      nodeId={id}
      fieldName="inputName"
      label="Name"
      initialValue={data?.inputName || id.replace('customInput-', 'input_')}
    />
    <SelectField
      nodeId={id}
      fieldName="inputType"
      label="Type"
      initialValue={data?.inputType || 'Text'}
      options={[
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' },
      ]}
    />
  </BaseNode>
);
