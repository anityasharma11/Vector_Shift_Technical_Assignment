import { NodeWrapper } from "./nodeWrapper";

export function NumberNode() {
    return (
      <NodeWrapper title="Number" outputHandles={[{id:1}]}>
        <input
          type="number"
          placeholder="Enter number"
          className="w-full"
        />
      </NodeWrapper>
    );
  }