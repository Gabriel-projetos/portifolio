import './contato.css'

import { useLanguage }                       from "../../context/LanguageContext"
import { motion }                            from 'framer-motion'

import Header                                from '../../components/header/header'
import FloatingSpheres                       from '../../components/animacoes/esferas/esferas'
import Form                                  from '../../components/formulario/formulario'

import curriculoPt                           from '../../assets/Gabriel-Motta-Curriculo-PT.pdf'
import curriculoEn                           from '../../assets/Gabriel-Motta-Curriculo-EN.pdf'

const containerVariants = {
     hidden: {},
     visible: {
          transition: { staggerChildren: 0.7 }
     }
}

const iconsContainerVariants = {
     hidden: {},
     visible: {
          transition: {
               delayChildren: 1.2,
               staggerChildren: 0.15
          }
     }
}

const iconeVariants = {
     hidden: { opacity: 0, x: -20 },
     visible: { opacity: 1, x: 0, transition: { duration: 0.4 }}
}

export default function Contato(){
     const { t, idioma } = useLanguage()

     // Fica dentro do componente para poder usar `t` e `idioma`.
     // `chave` = texto traduzido | `nome` = nome próprio (não traduz)
     const redesSociais = [
          { chave: 'curriculo', link: idioma === 'pt' ? curriculoPt : curriculoEn },
          { nome: "GitHub",     link: "https://github.com/Gabriel-projetos" },
          { nome: "Linkedin",   link: "https://www.linkedin.com/in/gabriel-motta-54a8ba272" }
     ]

     return(
          <>
          <FloatingSpheres/>
          <div className='contato'>
               <Header titulo={t.contato.titulo} links={['menu', 'sobre']}/>
               <motion.div className="container-contato"
                           variants={containerVariants}
                           initial="hidden"
                           animate="visible">
                    <motion.div className="icons-container"
                                variants={iconsContainerVariants}
                                custom={2}>
                         {redesSociais.map((rede) =>
                              <motion.a className='midia-icons'
                                        key={rede.chave ?? rede.nome}
                                        href={rede.link}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        variants={iconeVariants}>
                                   {/* Ícone de Seta (Arrow Up Right Stroke) */}
                                   <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                   >
                                        <line x1="7" y1="17" x2="17" y2="7"></line>
                                        <polyline points="7 7 17 7 17 17"></polyline>
                                   </svg>
                                   <span>{rede.chave ? t.contato[rede.chave] : rede.nome}</span>
                              </motion.a>
                         )}
                    </motion.div>

                    <div className='text'>
                         <h1>{t.contato.tituloForm}</h1>
                         <Form texto={t.contato.enviar} />
                    </div>
               </motion.div>
          </div>
          </>
     )
}