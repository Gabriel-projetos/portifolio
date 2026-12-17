from pydantic import BaseModel, ConfigDict

class ProjetoOut(BaseModel):
    id: int
    nome: str
    TecID: int | None = None
    Image: str | None = None
    ano: int | None = None
    categorias: str | None = None
    desc: str | None = None

    model_config = ConfigDict(from_attributes=True)

class LoginSchema(BaseModel):
    senha: str