// textNode.js

import { useEffect, useRef, useState } from 'react';
import { NodeWrapper } from './nodeWrapper';
import { Handle, Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);

  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }

     const regex = /\{\{\s*(\w+)\s*\}\}/g;
     const vars = new Set();
     let match;
 
     while ((match = regex.exec(currText)) !== null) {
       vars.add(match[1]);
     }
 
     setVariables([...vars]);
  }, [currText]);

  return (
      <NodeWrapper title={"Text"} outputHandles={[{id:1}]}>
        
        <div>
          <label>
            Text:
            {/* <input 
              type="text" 
              value={currText} 
              onChange={handleTextChange} 
            /> */}

            <textarea ref={textareaRef} id="txt" className='w-full h-auto' value={currText} onChange={handleTextChange}  type="text" onkeypress="this.style.width = ((this.value.length + 1) * 8) + 'px';" />

          </label>
        </div>
        {variables.map((v, i) => (
        <Handle
          key={v}
          id={v}
          type="target"
          position={Position.Left}
          style={{ top: 60 + i * 20 }}
        />
      ))}
      </NodeWrapper>
  );
}
