from fastapi            import APIRouter, Depends, HTTPException
from sqlalchemy.orm     import Session

from app.dependencies           import pegar_sessao
from app.schemas                import ProjetoOut
from app.models.model_projetos  import Projeto

projetos_router = APIRouter(prefix="/projetos", tags=["Projetos"])

@projetos_router.get("", response_model=list[ProjetoOut])
def listar(categoria: str | None = None, session: Session = Depends(pegar_sessao)):
    consulta = session.query(Projeto)
    if categoria:
        consulta = consulta.filter(Projeto.categorias == categoria)
    return consulta.order_by(Projeto.ano.desc()).all()

@projetos_router.get("/{id}", response_model=ProjetoOut)
def detalhe(id: int, session: Session = Depends(pegar_sessao)):
    projeto = session.get(Projeto, id)
    if not projeto:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")
    return projeto