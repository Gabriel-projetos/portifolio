from pydantic import BaseModel, ConfigDict

class TecnologiaCreate(BaseModel):
    nome: str
    logo: str | None = None

class TecnologiaOut(TecnologiaCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)

class ProjetoCreate(BaseModel):
    nome: str
    Image: str | None = None
    ano: int | None = None
    categorias: str | None = None
    desc: str | None = None
    github: str | None = None
    demo: str | None = None
    tecnologias: list[int] = []          # IDs das tecnologias marcadas

class ProjetoOut(BaseModel):
    id: int
    nome: str
    Image: str | None = None
    ano: int | None = None
    categorias: str | None = None
    desc: str | None = None
    github: str | None = None
    demo: str | None = None
    tecnologias: list[TecnologiaOut] = []
    model_config = ConfigDict(from_attributes=True)

class LoginSchema(BaseModel):
    senha: str