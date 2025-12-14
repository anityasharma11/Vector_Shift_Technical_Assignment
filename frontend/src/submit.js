// submit.js

import { useStore } from "./store";
import axios from "axios";

export const SubmitButton = () => {
    const nodes = useStore((state)=> state.nodes);
    const edges = useStore((state)=> state.edges);

    const process_data = async ()=>{
        try{
            const response = await axios.post(process.env.REACT_APP_BASE_URL+"/pipelines/parse",{
                nodes,
                edges
            });
            const { is_dag, num_nodes, num_edges } = response.data;
            alert(`is_dag: ${is_dag} \nnum_nodes: ${num_nodes} \nnum_edges: ${num_edges}`);
        }catch(exception){
            console.error("Something went wrong: ", exception);
        }
        
    }

    return (
        <div  style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button onClick={process_data} className="bg-[#1c2536] text-white px-4 py-2 rounded-xl" type="submit">Submit</button>
        </div>
    );
}
