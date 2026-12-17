import './sobre.css'

import Header                      from '../../components/header/header'
import PerlinFundo                 from '../../components/animacoes/PerlinNoise/PerlinFundo'
import foto5                       from '../../assets/fotos/foto5.jpeg'
import fotoComp                    from '../../assets/fotoComp.png'

import { FiBook, FiActivity }      from 'react-icons/fi'
import { LuUtensils, LuWine }      from 'react-icons/lu'
import { FaLinkedin, FaGithub }    from 'react-icons/fa'

import { useLanguage }             from '../../context/LanguageContext'

const hobbies = [
     { chave: 'hobby1', Icon: FiBook },
     { chave: 'hobby2', Icon: LuWine },
     { chave: 'hobby3', Icon: LuUtensils },
     { chave: 'hobby4', Icon: FiActivity },
     
]

const rows = [
     { chave: 'row1', alinhamento: 'start' },
     { chave: 'row2', alinhamento: 'end' },
     { chave: 'row3', alinhamento: 'center' },
]

export default function Sobre(){
     const {t} = useLanguage()

     return(
          <>
               <PerlinFundo tamanhoCelula={window.innerWidth < 768 ? 18 : 12} />

               <div className="sobre">
                    <Header titulo={t.sobre.titulo} links={['menu', 'contato', 'projetos']}/>

                    <div className="hero">
                         <div className="img-container">
                              <img
                                   className="hero-imagem"
                                   src={foto5}
                                   loading="lazy"
                              />
                         </div>
                         <div className="text-wrapper">
                              <h1>{t.sobre.titulo}</h1>
                              <p> {t.sobre.hero} </p>
                            </div>
                    </div>
                    
                    <div className="row-container">
                         {rows.map(({ chave, alinhamento }) => (
                              <div className="sobre-row" key={chave}>
                                   <div className="sobre-row-texto">
                                        <h2>{t.sobre[`${chave}Titulo`]}</h2>
                                        <p>{t.sobre[`${chave}Text`]}</p>
                                   </div>

                                   <div className={`sobre-row-imagens alinha-${alinhamento}`}>
                                        <img src={fotoComp} className="sobre-img" alt="" loading="lazy" />
                                        <img src={fotoComp} className="sobre-img sobre-img-centro" alt="" loading="lazy" />
                                        <img src={fotoComp} className="sobre-img" alt="" loading="lazy" />
                                   </div>
                              </div>
                         ))}

                         <div className="hobbies">
                              <h2>{t.sobre.hobbiesTitulo}</h2>
                              <div className="hobbies-grid">
                                   {hobbies.map(({ chave, Icon }) => (
                                        <div className="hobby" key={chave}>
                                             <Icon size={28} />
                                             <h3>{t.sobre[chave + 'Titulo']}</h3>
                                             <p>{t.sobre[chave + 'Texto']}</p>
                                        </div>
                                   ))}
                              </div>
                         </div>
                    </div>

                    <footer className="footer-trabalhos">
                         <div className="left">
                              <a href="/">
                                   Gabriel Motta Rossetto</a>
                              <a href="/contato" className='subtitulo'>
                                   {t.header.contato}</a>
                              <a href="/sobre" className='subtitulo'>
                                   {t.header.sobre}</a>
                         </div>

                         <div className="social-media">
                              <a href="http://www.linkedin.com/in/gabriel-motta-54a8ba272" 
                                   target='_blank' rel='noopener noreferrer'>
                                   <FaLinkedin size={25}/></a>
                              <a href="https://github.com/Gabriel-projetos"
                                   target='_blank' rel='noopener noreferrer'>
                                   <FaGithub size={25}/></a>
                         </div>
                    </footer>

               </div>
          </>
     )
}