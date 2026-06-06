// llmNode.js

import { BaseNode, Position } from './BaseNode';

export const LLMNode = ({ id }) => (
  <BaseNode
    id={id}
    title="LLM"
    icon={'\u2728'}
    accent="#8b5cf6"
    handles={[
      { type: 'target', position: Position.Left, id: `${id}-system`, label: 'system' },
      { type: 'target', position: Position.Left, id: `${id}-prompt`, label: 'prompt' },
      { type: 'source', position: Position.Right, id: `${id}-response`, label: 'response' },
    ]}
  >
    <p className="vs-node__text">A large language model that turns a system prompt and a user prompt into a response.</p>
  </BaseNode>
);
