from sqlalchemy        import create_engine, Column, String, Integer, ForeignKey, Table   # type: ignore
from sqlalchemy.orm    import declarative_base, relationship                              # type: ignore

# Conexão com o banco
db = create_engine("sqlite:///projetos.db")

# Base das tabelas
Base = declarative_base()

# Tabela associativa: um projeto tem várias tecnologias e vice-versa
projeto_tecnologia = Table(
     "projeto_tecnologia", Base.metadata,
     Column("projeto_id",    Integer, ForeignKey("projetos.id"),   primary_key=True),
     Column("tecnologia_id", Integer, ForeignKey("Tecnologia.id"), primary_key=True),
)

class Tecnologia(Base):
     __tablename__ = "Tecnologia"

     id   = Column("id", Integer, primary_key=True, autoincrement=True)
     nome = Column("nome", String, nullable=False, unique=True)
     logo = Column("Image", String)

     projetos = relationship("Projeto", secondary=projeto_tecnologia,
                             back_populates="tecnologias")

class Projeto(Base):
     __tablename__ = "projetos"

     id         = Column("id", Integer, primary_key=True, autoincrement=True)
     nome       = Column("nome", String, nullable=False)
     Image      = Column("Image", String)
     ano        = Column("ano", Integer)
     categorias = Column("categorias", String)   # "Back,Front,Faculdade"
     desc       = Column("desc", String)
     github     = Column("github", String)
     demo       = Column("demo", String)

     tecnologias = relationship("Tecnologia", secondary=projeto_tecnologia,
                                back_populates="projetos", lazy="selectin")

# Cria as tabelas se ainda não existirem
Base.metadata.create_all(bind=db)