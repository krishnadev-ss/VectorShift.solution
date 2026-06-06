// outputNode.js

import { BaseNode, Position } from './BaseNode';
import { TextField, SelectField } from './fields';

export const OutputNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Output"
    icon={'\u2190'}
    accent="#ef4444"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-value` },
    ]}
  >
    <TextField
      nodeId={id}
      fieldName="outputName"
      label="Name"
      initialValue={data?.outputName || id.replace('customOutput-', 'output_')}
    />
    <SelectField
      nodeId={id}
      fieldName="outputType"
      label="Type"
      initialValue={data?.outputType || 'Text'}
      options={[
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' },
      ]}
    />
  </BaseNode>
);
