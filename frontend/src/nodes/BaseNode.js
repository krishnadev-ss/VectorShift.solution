// BaseNode.js
// A configuration-driven node shell shared by every node type.
// New nodes only need to describe their title, icon, handles and body
// instead of re-implementing the wrapper, handles and styling each time.

import { Handle, Position } from 'reactflow';
import './nodes.css';

// Evenly distributes a set of handles along a vertical edge so that two
// handles sit at 1/3 and 2/3, three at 1/4, 2/4, 3/4, and so on.
const handleOffset = (index, total) => `${((index + 1) / (total + 1)) * 100}%`;

const resolveHandles = (handles) => {
  const grouped = handles.reduce((acc, handle) => {
    const side = handle.position ?? Position.Left;
    acc[side] = acc[side] || [];
    acc[side].push(handle);
    return acc;
  }, {});

  return Object.entries(grouped).flatMap(([side, sideHandles]) =>
    sideHandles.map((handle, index) => ({
      ...handle,
      position: side,
      computedTop: handle.style?.top ?? handleOffset(index, sideHandles.length),
    }))
  );
};

export const BaseNode = ({
  id,
  title,
  icon,
  accent = '#6366f1',
  handles = [],
  className = '',
  style,
  children,
}) => {
  const resolved = resolveHandles(handles);

  return (
    <div
      className={`vs-node ${className}`}
      style={{ '--vs-accent': accent, ...style }}
    >
      {resolved.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          className="vs-handle"
          style={{ ...handle.style, top: handle.computedTop }}
        >
          {handle.label && (
            <span
              className={`vs-handle__label vs-handle__label--${handle.position}`}
            >
              {handle.label}
            </span>
          )}
        </Handle>
      ))}

      <header className="vs-node__header">
        {icon && <span className="vs-node__icon">{icon}</span>}
        <span className="vs-node__title">{title}</span>
      </header>

      <div className="vs-node__body">{children}</div>
    </div>
  );
};

export { Position };
