// noteNode.js
// A handle-less "sticky note" node, showing the abstraction also works
// for nodes with no connections at all.

import { BaseNode } from './BaseNode';
import { TextAreaField } from './fields';

export const NoteNode = ({ id, data }) => (
  <BaseNode
    id={id}
    title="Note"
    icon={'\u270E'}
    accent="#eab308"
    handles={[]}
  >
    <TextAreaField
      nodeId={id}
      fieldName="note"
      initialValue={data?.note || ''}
      placeholder="Add a comment for your teammates..."
      rows={3}
    />
  </BaseNode>
);
