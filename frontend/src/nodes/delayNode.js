// delayNode.js

import { BaseNode, Position } from './BaseNode';
import { NumberField, SelectField } from './fields';

export const DelayNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Delay"
    icon={'\u23F1'}
    accent="#a855f7"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-trigger`, label: 'in' },
      { type: 'source', position: Position.Right, id: `${id}-output`, label: 'out' },
    ]}
  >
    <NumberField
      nodeId={id}
      fieldName="duration"
      label="Duration"
      initialValue={data?.duration ?? 1}
      min={0}
      step={0.5}
    />
    <SelectField
      nodeId={id}
      fieldName="unit"
      label="Unit"
      initialValue={data?.unit || 'seconds'}
      options={[
        { value: 'milliseconds', label: 'Milliseconds' },
        { value: 'seconds', label: 'Seconds' },
        { value: 'minutes', label: 'Minutes' },
      ]}
    />
  </BaseNode>
);
