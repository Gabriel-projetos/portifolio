from fastapi            import APIRouter, Depends, HTTPException                      # type: ignore
from sqlalchemy.orm     import Session                                                # type: ignore

from app.dependencies           import pegar_sessao, exigir_admin
from app.schemas                import TecnologiaOut, TecnologiaCreate
from app.models.model_projetos  import Tecnologia

tecnologias_router = APIRouter(prefix="/tecnologias", tags=["Tecnologias"])

@tecnologias_router.get("", response_model=list[TecnologiaOut])
def listar(session: Session = Depends(pegar_sessao)):
    return session.query(Tecnologia).order_by(Tecnologia.nome).all()

@tecnologias_router.post("", response_model=TecnologiaOut, status_code=201,
                         dependencies=[Depends(exigir_admin)])
def criar(dados: TecnologiaCreate, session: Session = Depends(pegar_sessao)):
    if session.query(Tecnologia).filter(Tecnologia.nome == dados.nome).first():
        raise HTTPException(status_code=400, detail="Tecnologia já cadastrada")
    tec = Tecnologia(nome=dados.nome, logo=dados.logo)
    session.add(tec)
    session.commit()
    session.refresh(tec)
    return tec

@tecnologias_router.delete("/{id}", status_code=204,
                           dependencies=[Depends(exigir_admin)])
def apagar(id: int, session: Session = Depends(pegar_sessao)):
    tec = session.get(Tecnologia, id)
    if not tec:
        raise HTTPException(status_code=404, detail="Tecnologia não encontrada")
    session.delete(tec)
    session.commit()