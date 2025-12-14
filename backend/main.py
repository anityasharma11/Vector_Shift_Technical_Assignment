from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
from models import Graph
from service import Service


app = FastAPI()

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(body: Graph):
    
    is_dag: bool=Service.check_is_dag(body.nodes, body.edges)

    return {'num_nodes': len(body.nodes), 'num_edges': len(body.edges), 'is_dag': is_dag}
