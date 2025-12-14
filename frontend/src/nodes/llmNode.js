// llmNode.js
import { NodeWrapper } from './nodeWrapper';

export const LLMNode = ({ id, data }) => {

  return (
    <NodeWrapper title={"LLM"} inputHandles={[{id:1},{id:2}]} outputHandles={[{id:1}]}>
      <div>
        <span>This is a LLM.</span>
      </div>
    </NodeWrapper>
    
      
    
  );
}
