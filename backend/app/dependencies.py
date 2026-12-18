from fastapi                       import Depends, HTTPException                             # type: ignore
from fastapi.security              import HTTPBearer, HTTPAuthorizationCredentials           # type: ignore
from sqlalchemy.orm                import sessionmaker                                       # type: ignore

from app.models.model_projetos     import db
from app.routes.auth_routes        import verificar_token

def pegar_sessao():
     Session = sessionmaker(bind=db)
     session = Session()
     try:
          yield session
     finally:
          session.close()

seguranca = HTTPBearer()

def exigir_admin(credenciais: HTTPAuthorizationCredentials = Depends(seguranca)):
     if not verificar_token(credenciais.credentials, tipo="access"):
          raise HTTPException(status_code=401, detail="Token inválido ou expirado")
     return True