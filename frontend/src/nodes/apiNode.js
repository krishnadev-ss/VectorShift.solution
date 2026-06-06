// apiNode.js

import { BaseNode, Position } from './BaseNode';
import { SelectField, TextField } from './fields';

export const ApiNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="API Request"
    icon={'\u2601'}
    accent="#3b82f6"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-body`, label: 'body' },
      { type: 'source', position: Position.Right, id: `${id}-response`, label: 'res' },
      { type: 'source', position: Position.Right, id: `${id}-error`, label: 'err' },
    ]}
  >
    <SelectField
      nodeId={id}
      fieldName="method"
      label="Method"
      initialValue={data?.method || 'GET'}
      options={[
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' },
      ]}
    />
    <TextField
      nodeId={id}
      fieldName="url"
      label="URL"
      initialValue={data?.url || ''}
      placeholder="https://api.example.com"
    />
  </BaseNode>
);
