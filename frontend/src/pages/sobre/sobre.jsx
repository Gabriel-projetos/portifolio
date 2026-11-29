import './sobre.css'

import Header                      from '../../components/header/header'
import PerlinFundo                 from '../../components/animacoes/PerlinNoise/PerlinFundo'
import foto5                       from '../../assets/fotos/foto5.jpeg'
import fotoComp                    from '../../assets/fotoComp.png'

import { useLanguage }             from '../../context/LanguageContext'

export default function Sobre(){
     const {t} = useLanguage()

     return(
          <>
               <PerlinFundo quantidade={window.innerWidth < 768 ? 200 : 450}/>

               <div className="sobre">
                    <Header titulo={t.sobre.titulo} links={['menu', 'trabalheComigo', 'projetos']}/>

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
                    
                    <div className="rows">
                         <div className="row1">
                              <div className="text">
                                   <h1>{t.sobre.row1Titulo}</h1>      
                                   <p>{t.sobre.row1Text}</p>
                              </div>

                              <div className="container-images">
                                   <img src={fotoComp}
                                        className='img-coluna'/>
                                   <img src={fotoComp}
                                        className='img-coluna-centro'/>
                                   <img src={fotoComp}
                                        className='img-coluna'/>
                              </div>
                         </div>
                    </div>

               </div>
          </>
     )
}