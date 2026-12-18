from fastapi            import APIRouter, Depends, HTTPException                      # type: ignore
from sqlalchemy.orm     import Session                                                # type: ignore

from app.dependencies           import pegar_sessao, exigir_admin
from app.schemas                import ProjetoOut, ProjetoCreate
from app.models.model_projetos  import Projeto, Tecnologia

projetos_router = APIRouter(prefix="/projetos", tags=["Projetos"])

def buscar_tecnologias(session: Session, ids: list[int]):
    if not ids:
        return []
    return session.query(Tecnologia).filter(Tecnologia.id.in_(ids)).all()

# ===== Públicas =====
@projetos_router.get("", response_model=list[ProjetoOut])
def listar(categoria: str | None = None, session: Session = Depends(pegar_sessao)):
    projetos = session.query(Projeto).order_by(Projeto.ano.desc()).all()
    if categoria:
        projetos = [
            p for p in projetos
            if categoria in [c.strip() for c in (p.categorias or "").split(",")]
        ]
    return projetos

@projetos_router.get("/{id}", response_model=ProjetoOut)
def detalhe(id: int, session: Session = Depends(pegar_sessao)):
    projeto = session.get(Projeto, id)
    if not projeto:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")
    return projeto

# ===== Protegidas (exigem access token) =====
@projetos_router.post("", response_model=ProjetoOut, status_code=201,
                      dependencies=[Depends(exigir_admin)])
def criar(dados: ProjetoCreate, session: Session = Depends(pegar_sessao)):
    projeto = Projeto(
        nome=dados.nome,
        Image=dados.Image,
        ano=dados.ano,
        categorias=dados.categorias,
        desc=dados.desc,
        github=dados.github or None,
        demo=dados.demo or None,
        tecnologias=buscar_tecnologias(session, dados.tecnologias),
    )
    session.add(projeto)
    session.commit()
    session.refresh(projeto)
    return projeto

@projetos_router.put("/{id}", response_model=ProjetoOut,
                     dependencies=[Depends(exigir_admin)])
def editar(id: int, dados: ProjetoCreate, session: Session = Depends(pegar_sessao)):
    projeto = session.get(Projeto, id)
    if not projeto:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")

    projeto.nome        = dados.nome
    projeto.Image       = dados.Image
    projeto.ano         = dados.ano
    projeto.categorias  = dados.categorias
    projeto.desc        = dados.desc
    projeto.github      = dados.github or None
    projeto.demo        = dados.demo or None
    projeto.tecnologias = buscar_tecnologias(session, dados.tecnologias)

    session.commit()
    session.refresh(projeto)
    return projeto

@projetos_router.delete("/{id}", status_code=204,
                        dependencies=[Depends(exigir_admin)])
def apagar(id: int, session: Session = Depends(pegar_sessao)):
    projeto = session.get(Projeto, id)
    if not projeto:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")
    session.delete(projeto)
    session.commit()