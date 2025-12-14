import { Handle, Position } from "reactflow"

export const NodeWrapper = ({ children, inputHandles, outputHandles, title }) => {


    return <div className={'w-50 h-auto rounded-xl border border-s-black ' } >
    
        {inputHandles?.length > 0 && inputHandles.map((handle, idx)=>{
                return <Handle
                    type={"target"}
                    position={Position.Left}
                    id={`${handle.id}-system`}
                    style={{top: `${(100*(idx+1))/(inputHandles.length+1)}%`}}
                />
            })
        }

        <div className="bg-[#1c2536] p-1 pl-2 rounded-t-lg">
          <span className="text-white relative">{title}</span>
        </div>

        
        <div className="p-2 ">
            {children}
        </div>

    {outputHandles?.length > 0 && outputHandles.map((handle, idx)=>{
            return <Handle
                type={"source"}
                position={Position.Right}
                id={`${handle.id}-system`}
                style={{top: `${(100*(idx+1))/(outputHandles.length+1)}%`}}
            />
        })
    }
  </div>
}