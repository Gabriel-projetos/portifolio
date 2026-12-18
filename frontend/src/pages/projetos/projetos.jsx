import './projetos.css'

import { useEffect, useMemo, useState } from 'react'
import { motion }                       from 'framer-motion'
import { FaGithub }                     from 'react-icons/fa'
import { FiExternalLink }               from 'react-icons/fi'

import Header                           from '../../components/header/header'
import PerlinFundo                      from '../../components/animacoes/PerlinNoise/PerlinFundo'
import { useLanguage }                  from '../../context/LanguageContext'
import { projetosFallback }             from './dadosFallback'

const API = import.meta.env.VITE_API_URL

// URL completa e caminhos com "/" (arquivos da pasta public do front) ficam como estão;
// nome de arquivo sem barra (ex.: static/der.png) vira endereço do backend
const resolverImagem = (src) => {
     if (!src) return ''
     if (/^(https?:|data:|blob:|\/)/.test(src)) return src
     return `${API}/${src}`
}

// "Back,Front" -> ['Back', 'Front']
const textoParaLista = (texto) =>
     texto ? texto.split(',').map((c) => c.trim()).filter(Boolean) : []

// Padroniza o formato da API (nome, desc, Image...) e o do fallback (nome_pt, desc_en...)
const normalizar = (p, idioma, vindoDaApi) => ({
     id:          p.id,
     nome:        p.nome ?? (idioma === 'pt' ? p.nome_pt : p.nome_en),
     desc:        p.desc ?? (idioma === 'pt' ? p.desc_pt : p.desc_en),
     imagem:      vindoDaApi ? resolverImagem(p.Image ?? p.imagem) : (p.imagem ?? p.Image),
     ano:         p.ano,
     categorias:  textoParaLista(p.categorias ?? p.categoria ?? ''),
     // API devolve objetos {id, nome, logo}; o fallback devolve strings
     tecnologias: (p.tecnologias ?? []).map((t) => (typeof t === 'string' ? t : t.nome)),
     github:      p.github ?? null,
     demo:        p.demo ?? null,
     ordem:       p.ordem ?? 0,
})

export default function Projetos(){
     const { t, idioma } = useLanguage()

     const [brutos, setBrutos]       = useState([])
     const [estado, setEstado]       = useState('carregando') // carregando | ok | fallback
     const [categoria, setCategoria] = useState('todos')

     useEffect(() => {
          const controller = new AbortController()
          const timeout = setTimeout(() => controller.abort(), 8000)

          fetch(`${API}/projetos`, { signal: controller.signal })
               .then((r) => {
                    if (!r.ok) throw new Error('Falha na API')
                    return r.json()
               })
               .then((dados) => {
                    setBrutos(dados)
                    setEstado('ok')
               })
               .catch(() => {
                    setBrutos(projetosFallback)
                    setEstado('fallback')
               })
               .finally(() => clearTimeout(timeout))

          return () => {
               clearTimeout(timeout)
               controller.abort()
          }
     }, [])

     const projetos = useMemo(
          () => brutos.map((p) => normalizar(p, idioma, estado === 'ok')),
          [brutos, idioma, estado]
     )

     const categorias = useMemo(
          () => ['todos', ...new Set(projetos.flatMap((p) => p.categorias))],
          [projetos]
     )

     const visiveis = useMemo(
          () => projetos
               .filter((p) => categoria === 'todos' || p.categorias.includes(categoria))
               .sort((a, b) => a.ordem - b.ordem || (b.ano ?? 0) - (a.ano ?? 0)),
          [projetos, categoria]
     )

     const nomeCategoria = (c) => (c === 'todos' ? t.projetos.todos : (t.projetos.categorias?.[c] ?? c))

     return(
          <>
          <PerlinFundo tamanhoCelula={window.innerWidth < 768 ? 18 : 12} />

          <div className="projetos">
               <Header titulo={t.projetos.titulo} links={['menu', 'contato', 'sobre']} />

               <section className="projetos-intro">
                    <h1>{t.projetos.titulo}</h1>
                    <p>{t.projetos.subtitulo}</p>
               </section>

               {estado === 'carregando' && (
                    <p className="projetos-status" role="status">{t.projetos.carregando}</p>
               )}

               {estado === 'fallback' && (
                    <p className="projetos-status projetos-aviso" role="status">{t.projetos.erro}</p>
               )}

               {estado !== 'carregando' && categorias.length > 2 && (
                    <div className="projetos-filtros" role="group" aria-label="Filtrar por categoria">
                         {categorias.map((c) => (
                              <button
                                   key={c}
                                   className={`projetos-filtro ${categoria === c ? 'ativo' : ''}`}
                                   aria-pressed={categoria === c}
                                   onClick={() => setCategoria(c)}
                              >
                                   {nomeCategoria(c)}
                              </button>
                         ))}
                    </div>
               )}

               {estado !== 'carregando' && visiveis.length === 0 && (
                    <p className="projetos-status">{t.projetos.vazio}</p>
               )}

               <div className="projetos-grid">
                    {visiveis.map((p, i) => (
                         <motion.article
                              className="projeto-card"
                              key={p.id}
                              initial={{ opacity: 0, y: 30 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: '-80px' }}
                              transition={{ duration: 0.5, delay: Math.min(i * 0.1, 0.4) }}
                         >
                              {p.imagem && (
                                   <img
                                        className="projeto-card-img"
                                        src={p.imagem}
                                        alt={p.nome}
                                        loading="lazy"
                                   />
                              )}

                              <div className="projeto-card-corpo">
                                   {p.ano && <span className="projeto-ano">{p.ano}</span>}
                                   <h2>{p.nome}</h2>
                                   <p>{p.desc}</p>

                                   <div className="projeto-rodape">
                                        {p.tecnologias.length > 0 && (
                                             <ul className="projeto-tags">
                                                  {p.tecnologias.map((tag) => <li key={tag}>{tag}</li>)}
                                             </ul>
                                        )}

                                        <div className="projeto-links">
                                             {p.github && (
                                                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                                                       <FaGithub size={18} /> {t.projetos.codigo}
                                                  </a>
                                             )}
                                             {p.demo && (
                                                  <a href={p.demo} target="_blank" rel="noopener noreferrer">
                                                       <FiExternalLink size={18} /> {t.projetos.demo}
                                                  </a>
                                             )}
                                        </div>
                                   </div>
                              </div>
                         </motion.article>
                    ))}
               </div>
          </div>
          </>
     )
}