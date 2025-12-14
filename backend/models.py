from pydantic import BaseModel

class Graph(BaseModel):
    nodes: list
    edges: list