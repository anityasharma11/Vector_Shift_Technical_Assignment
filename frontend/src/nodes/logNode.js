import { NodeWrapper } from "./nodeWrapper";

export function LogNode() {
    return (
      <NodeWrapper title="Log" inputHandles={[{id:1}]}>
        <p className="text-sm text-gray-500">
          Logs value to console
        </p>
      </NodeWrapper>
    );
  }