import sys
import os
from fastapi                            import FastAPI                          # type: ignore
from fastapi.middleware.cors            import CORSMiddleware                   # type: ignore
from dotenv                             import load_dotenv                      # type: ignore

# O .env precisa ser carregado ANTES de importar as rotas
load_dotenv()

# Adiciona o diretório pai ao sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

# Roteadores
from app.routes.auth_routes             import auth_router
from app.routes.projetos_routes         import projetos_router
from app.routes.tecnologias_routes      import tecnologias_router
from app.text_mail                      import email_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(email_router)
app.include_router(projetos_router)
app.include_router(tecnologias_router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the API!"}