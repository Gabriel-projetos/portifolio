import os
from fastapi                import APIRouter, Depends, HTTPException                  # type: ignore
from pydantic               import BaseModel                                          # type: ignore
from passlib.context        import CryptContext                                       # type: ignore
from jose                   import jwt, JWTError                                      # type: ignore
from datetime               import datetime, timedelta, timezone

from app.schemas            import LoginSchema

auth_router = APIRouter(prefix="/auth", tags=["auth"])
bcrypt_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# === Configuração (lida do .env, carregado pelo main.py) =====
ADMIN_PASSWORD_HASH         = os.getenv("ADMIN_PASSWORD_HASH")
SECRET_KEY                  = os.getenv("SECRET_KEY")
ALGORITHM                   = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

class RefreshSchema(BaseModel):
    refresh_token: str

# === JWT =====================================================
def criar_token(tipo: str = "access", duracao_token: timedelta | None = None):
    if duracao_token is None:
        duracao_token = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    payload = {
        "sub":  "admin",
        "type": tipo,                       # impede usar refresh como access
        "exp":  datetime.now(timezone.utc) + duracao_token,
    }
    return jwt.encode(payload, SECRET_KEY, ALGORITHM)

def verificar_token(token: str, tipo: str = "access") -> bool:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("sub") == "admin" and payload.get("type") == tipo
    except JWTError:
        return False

def autenticar_usuario(senha: str) -> bool:
    if not ADMIN_PASSWORD_HASH or not SECRET_KEY:
        return False
    return bcrypt_context.verify(senha, ADMIN_PASSWORD_HASH)

# === Rotas ===================================================
@auth_router.get("/")
async def autenticar():
    """Rota simples só para checar que o módulo de auth está no ar."""
    return {"mensagem": "Auth ativo"}

@auth_router.post("/login")
async def login(login_schema: LoginSchema):
    if not autenticar_usuario(login_schema.senha):
        raise HTTPException(status_code=401, detail="Senha incorreta")

    return {
        "access_token":  criar_token("access"),
        "refresh_token": criar_token("refresh", timedelta(days=7)),
        "token_type":    "bearer",
    }

@auth_router.post("/refresh")
async def usar_refresh_token(dados: RefreshSchema):
    if not verificar_token(dados.refresh_token, tipo="refresh"):
        raise HTTPException(status_code=401, detail="Refresh token inválido ou expirado")

    return {"access_token": criar_token("access"), "token_type": "bearer"}