import './admin.css'

import { useEffect, useMemo, useState }  from 'react'
import { useNavigate }                   from 'react-router-dom'
import axios                             from 'axios'

import Header                            from '../../components/header/header'
import PerlinFundo                       from '../../components/animacoes/PerlinNoise/PerlinFundo'

const API        = import.meta.env.VITE_API_URL
const ROTA_LOGIN = '/auth'

const VAZIO      = {
     nome: '', Image: '', ano: '', categorias: [], tecnologias: [],
     desc: '', github: '', demo: '',
}
const CATEGORIAS = ['Design', 'Front', 'Back', 'Faculdade', 'Estudo de Caso']

// "Back,Front" -> ['Back', 'Front']
const textoParaLista = (texto) =>
     texto ? texto.split(',').map((c) => c.trim()).filter(Boolean) : []

export default function Admin(){
     const navigate = useNavigate()

     const [projetos, setProjetos]       = useState([])
     const [tecnologias, setTecnologias] = useState([])
     const [novaTec, setNovaTec]         = useState('')
     const [form, setForm]               = useState(VAZIO)
     const [editandoId, setEditando]     = useState(null)   // null = criando
     const [msg, setMsg]                 = useState('')
     const [carregando, setCarregando]   = useState(true)

     const sair = () => {
          localStorage.removeItem('token')
          localStorage.removeItem('refresh_token')
          navigate(ROTA_LOGIN)
     }

     // Cliente axios criado uma vez: envia o token e renova sozinho se expirar
     const api = useMemo(() => {
          const instancia = axios.create({ baseURL: API })

          instancia.interceptors.request.use((config) => {
               const token = localStorage.getItem('token')
               if (token) config.headers.Authorization = `Bearer ${token}`
               return config
          })

          instancia.interceptors.response.use(
               (resp) => resp,
               async (erro) => {
                    const original = erro.config
                    const refresh  = localStorage.getItem('refresh_token')

                    if (erro.response?.status === 401 && refresh && !original._tentou) {
                         original._tentou = true
                         try {
                              const { data } = await axios.post(`${API}/auth/refresh`, {
                                   refresh_token: refresh,
                              })
                              localStorage.setItem('token', data.access_token)
                              original.headers.Authorization = `Bearer ${data.access_token}`
                              return instancia(original)
                         } catch {
                              return Promise.reject(erro)
                         }
                    }
                    return Promise.reject(erro)
               }
          )

          return instancia
     }, [])

     const tratarErro = (erro) => {
          const status = erro.response?.status
          if (status === 401 || status === 403) {
               setMsg('Sessão expirada. Faça login novamente.')
               setTimeout(sair, 1200)
          } else if (erro.response?.data?.detail) {
               setMsg(`Erro: ${JSON.stringify(erro.response.data.detail)}`)
          } else {
               setMsg('Erro ao conectar com o servidor.')
          }
     }

     const carregar = async () => {
          try {
               const [proj, tecs] = await Promise.all([
                    api.get('/projetos'),
                    api.get('/tecnologias'),
               ])
               setProjetos(proj.data)
               setTecnologias(tecs.data)
          } catch (e) {
               tratarErro(e)
          } finally {
               setCarregando(false)
          }
     }

     useEffect(() => {
          if (!localStorage.getItem('token')) {
               navigate(ROTA_LOGIN)
               return
          }
          carregar()
          // eslint-disable-next-line react-hooks/exhaustive-deps
     }, [])

     const mudar  = (e) => setForm({ ...form, [e.target.name]: e.target.value })
     const limpar = () => { setForm(VAZIO); setEditando(null) }

     // liga/desliga um item numa lista do formulário (categorias ou tecnologias)
     const alternar = (campo, valor) => {
          setForm((f) => ({
               ...f,
               [campo]: f[campo].includes(valor)
                    ? f[campo].filter((x) => x !== valor)
                    : [...f[campo], valor],
          }))
     }

     const iniciarEdicao = (p) => {
          setEditando(p.id)
          setForm({
               nome:        p.nome ?? '',
               Image:       p.Image ?? '',
               ano:         p.ano ?? '',
               categorias:  textoParaLista(p.categorias),
               tecnologias: (p.tecnologias ?? []).map((t) => t.id),
               desc:        p.desc ?? '',
               github:      p.github ?? '',
               demo:        p.demo ?? '',
          })
          window.scrollTo({ top: 0, behavior: 'smooth' })
     }

     const salvar = async (e) => {
          e.preventDefault()
          setMsg('')

          // ano vazio vira null; lista de categorias vira texto "Back,Front"
          const corpo = {
               ...form,
               ano:        form.ano === '' ? null : Number(form.ano),
               categorias: form.categorias.join(','),
          }

          try {
               if (editandoId) {
                    await api.put(`/projetos/${editandoId}`, corpo)
                    setMsg('Projeto atualizado.')
               } else {
                    await api.post('/projetos', corpo)
                    setMsg('Projeto criado.')
               }
               limpar()
               carregar()
          } catch (e) {
               tratarErro(e)
          }
     }

     const apagar = async (p) => {
          if (!window.confirm(`Apagar "${p.nome}"? Isso não pode ser desfeito.`)) return
          try {
               await api.delete(`/projetos/${p.id}`)
               setMsg('Projeto apagado.')
               if (editandoId === p.id) limpar()
               carregar()
          } catch (e) {
               tratarErro(e)
          }
     }

     const adicionarTec = async (e) => {
          e.preventDefault()
          if (!novaTec.trim()) return
          try {
               await api.post('/tecnologias', { nome: novaTec.trim() })
               setNovaTec('')
               setMsg('Tecnologia adicionada.')
               carregar()
          } catch (e) {
               tratarErro(e)
          }
     }

     const apagarTec = async (t) => {
          if (!window.confirm(`Apagar a tecnologia "${t.nome}"? Ela sai de todos os projetos.`)) return
          try {
               await api.delete(`/tecnologias/${t.id}`)
               setForm((f) => ({ ...f, tecnologias: f.tecnologias.filter((id) => id !== t.id) }))
               setMsg('Tecnologia apagada.')
               carregar()
          } catch (e) {
               tratarErro(e)
          }
     }

     return(
          <>
          <PerlinFundo tamanhoCelula={window.innerWidth < 768 ? 18 : 12} />

          <div className="admin">
               <Header titulo="Admin" links={['menu', 'projetos']} />

               <div className="admin-topo">
                    <h1>Gerenciar projetos</h1>
                    <button className="admin-btn admin-btn-sec" onClick={sair}>Sair</button>
               </div>

               {msg && <p className="admin-msg" role="status">{msg}</p>}

               <section className="container">
                    <section className="formularios">
                         {/* ===== Formulário do projeto ===== */}
                         <form className="admin-form" onSubmit={salvar}>
                              <h2>{editandoId ? `Editando projeto #${editandoId}` : 'Novo projeto'}</h2>

                              <label>Nome
                                   <input name="nome" value={form.nome} onChange={mudar} required />
                              </label>

                              <label>Ano
                                   <input name="ano" type="number" value={form.ano} onChange={mudar} />
                              </label>

                              <fieldset className="admin-categorias">
                                   <legend>Categorias</legend>
                                   {CATEGORIAS.map((c) => (
                                        <label key={c} className="admin-check">
                                             <input type="checkbox"
                                                  checked={form.categorias.includes(c)}
                                                  onChange={() => alternar('categorias', c)} />
                                             {c}
                                        </label>
                                   ))}
                              </fieldset>

                              <fieldset className="admin-categorias">
                                   <legend>Tecnologias</legend>
                                   {tecnologias.length === 0 && <span>Cadastre tecnologias na seção acima.</span>}
                                   {tecnologias.map((t) => (
                                        <label key={t.id} className="admin-check">
                                             <input type="checkbox"
                                                  checked={form.tecnologias.includes(t.id)}
                                                  onChange={() => alternar('tecnologias', t.id)} />
                                             {t.nome}
                                        </label>
                                   ))}
                              </fieldset>

                              <label>Imagem (URL ou caminho, ex.: /projetos/portifolio.png)
                                   <input name="Image" value={form.Image} onChange={mudar} />
                              </label>

                              <div className="admin-linha admin-linha-2">
                                   <label>Link do GitHub
                                        <input name="github" type="url"
                                             placeholder="https://github.com/usuario/repositorio"
                                             value={form.github} onChange={mudar} />
                                   </label>

                                   <label>Link do site (demo)
                                        <input name="demo" type="url"
                                             placeholder="https://..."
                                             value={form.demo} onChange={mudar} />
                                   </label>
                              </div>

                              <label>Descrição
                                   <textarea name="desc" rows="5" value={form.desc} onChange={mudar} />
                              </label>

                              <div className="admin-acoes">
                                   <button className="admin-btn" type="submit">
                                        {editandoId ? 'Salvar alterações' : 'Adicionar projeto'}
                                   </button>
                                   {editandoId && (
                                        <button className="admin-btn admin-btn-sec" type="button" onClick={limpar}>
                                             Cancelar edição
                                        </button>
                                   )}
                              </div>
                         </form>

                         {/* ===== Tecnologias ===== */}
                         <section className="admin-form">
                              <h2>Tecnologias</h2>

                              <div className="admin-tags">
                                   {tecnologias.length === 0 && <span>Nenhuma cadastrada ainda.</span>}
                                   {tecnologias.map((t) => (
                                        <span className="admin-tag" key={t.id}>
                                             {t.nome}
                                             <button type="button" aria-label={`Apagar ${t.nome}`}
                                                  onClick={() => apagarTec(t)}>×</button>
                                        </span>
                                   ))}
                              </div>

                              <form className="admin-linha-tec" onSubmit={adicionarTec}>
                                   <input placeholder="Ex.: React, Python, MySQL"
                                        value={novaTec}
                                        onChange={(e) => setNovaTec(e.target.value)} />
                                   <button className="admin-btn admin-btn-sec" type="submit">Adicionar</button>
                              </form>
                         </section>
                    </section>

                    {/* ===== Lista ===== */}
                    <section className="admin-lista">
                         <h2>Projetos cadastrados ({projetos.length})</h2>

                         {carregando && <p>Carregando...</p>}
                         {!carregando && projetos.length === 0 && <p>Nenhum projeto ainda.</p>}

                         {projetos.map((p) => (
                              <div className="admin-item" key={p.id}>
                                   <div className="admin-item-info">
                                        <strong>{p.nome}</strong>
                                        <span>
                                             {[p.ano,
                                             textoParaLista(p.categorias).join(', '),
                                             (p.tecnologias ?? []).map((t) => t.nome).join(', ')]
                                                  .filter(Boolean)
                                                  .join(' · ')}
                                        </span>
                                   </div>
                                   <div className="admin-item-acoes">
                                        <button className="admin-btn admin-btn-sec" onClick={() => iniciarEdicao(p)}>
                                             Editar
                                        </button>
                                        <button className="admin-btn admin-btn-perigo" onClick={() => apagar(p)}>
                                             Apagar
                                        </button>
                                   </div>
                              </div>
                         ))}
                    </section>
               </section>
          </div>
          </>
     )
}