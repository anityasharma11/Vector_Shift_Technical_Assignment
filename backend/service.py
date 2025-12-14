class Service:

    @staticmethod
    def check_is_dag(nodes: list, edges: list)->bool:
        id_dict: dict[str, int] = {}
        for idx in range(len(nodes)):
            id_dict[nodes[idx]["id"]] = idx
        
        graph: dict[int, list[int]] = {}
        for idx in range(len(edges)):
            key: int = id_dict[edges[idx]["source"]]
            if key not in graph:
                graph[key] = []
            graph[key].append(id_dict[edges[idx]["target"]])
        
        vis: list = [0] * len(id_dict)
        vis_path: list = [0] * len(id_dict)


        check: bool= False
        for idx in range(len(vis)):
            if vis[idx] != 1:
                check = check or Service._dfs(idx, graph, vis, vis_path)

        return check

    @staticmethod
    def _dfs(idx: int, graph: dict, vis: list, vis_path: list) -> bool:
        if vis_path[idx] == 1:
            return True
        if vis[idx] == 1:
            return False

        vis[idx] = 1
        vis_path[idx] = 1

        check: bool= False
        for i in graph.get(idx,[]):
            check = check or Service._dfs(i, graph, vis, vis_path)

        vis_path[idx] = 0
        return check




