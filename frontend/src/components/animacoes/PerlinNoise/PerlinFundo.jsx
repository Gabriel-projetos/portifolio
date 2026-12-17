import { memo, useEffect, useRef } from 'react'
import './perlinFundo.css'

/* ===== Perlin noise 3D (implementação clássica de Ken Perlin) ===== */
function criarPerlin() {
     const p = new Uint8Array(512)
     const base = Array.from({ length: 256 }, (_, i) => i)

     for (let i = 255; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[base[i], base[j]] = [base[j], base[i]]
     }
     for (let i = 0; i < 512; i++) p[i] = base[i & 255]

     const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10)
     const lerp = (t, a, b) => a + t * (b - a)
     const grad = (hash, x, y, z) => {
          const h = hash & 15
          const u = h < 8 ? x : y
          const v = h < 4 ? y : (h === 12 || h === 14 ? x : z)
          return ((h & 1) === 0 ? u : -u) + ((h & 2) === 0 ? v : -v)
     }

     return function noise(x, y, z) {
          const X = Math.floor(x) & 255
          const Y = Math.floor(y) & 255
          const Z = Math.floor(z) & 255
          x -= Math.floor(x)
          y -= Math.floor(y)
          z -= Math.floor(z)
          const u = fade(x), v = fade(y), w = fade(z)

          const A  = p[X] + Y,     AA = p[A] + Z, AB = p[A + 1] + Z
          const B  = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z

          return lerp(w,
               lerp(v,
                    lerp(u, grad(p[AA], x, y, z),         grad(p[BA], x - 1, y, z)),
                    lerp(u, grad(p[AB], x, y - 1, z),     grad(p[BB], x - 1, y - 1, z))),
               lerp(v,
                    lerp(u, grad(p[AA + 1], x, y, z - 1),     grad(p[BA + 1], x - 1, y, z - 1)),
                    lerp(u, grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1))))
     }
}

/* Marching squares: arestas de cada célula (0 topo, 1 direita, 2 base, 3 esquerda)
   e quais pares de arestas são ligados por um segmento, para cada um dos 16 casos */
const SEGMENTOS = [
     [], [[3, 2]], [[2, 1]], [[3, 1]],
     [[0, 1]], [[0, 3], [2, 1]], [[0, 2]], [[0, 3]],
     [[0, 3]], [[0, 2]], [[0, 1], [2, 3]], [[0, 1]],
     [[3, 1]], [[1, 2]], [[3, 2]], [],
]

// Fora do componente: mesma referência em todos os renders (evita refazer o efeito)
const DOURADAS_PADRAO = [3, -5]

function PerlinFundo({
     tamanhoCelula = 12,       // menor = linhas mais suaves, porém mais pesado
     escala        = 0.0012,   // menor = curvas mais largas e calmas
     tempo         = 0.0003,   // velocidade com que o relevo muda (bem lento)
     espacamento   = 0.07,     // distância entre curvas (maior = menos curvas)
     douradas      = DOURADAS_PADRAO, // índices das curvas douradas
     opacidade     = 0.16,     // opacidade das curvas comuns
     fps           = 20,       // limite de quadros por segundo
}) {
     const canvasRef = useRef(null)

     useEffect(() => {
          const canvas = canvasRef.current
          const ctx = canvas.getContext('2d')
          const noise = criarPerlin()
          const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          const cs = tamanhoCelula
          const intervalo = 1000 / fps

          let largura = 0
          let altura = 0
          let cols = 0
          let linhas = 0
          let campo = new Float32Array(0)
          let t = 0
          let frameId = null
          let ultimo = 0
          let corTraco = '#ffffff'
          let corOuro = '#ffc300'

          const lerCores = () => {
               const css = getComputedStyle(document.documentElement)
               corTraco = css.getPropertyValue('--cor-texto').trim() || corTraco
               corOuro  = css.getPropertyValue('--cor-destaque').trim() || corOuro
          }

          const redimensionar = () => {
               const dpr = Math.min(window.devicePixelRatio || 1, 2)
               largura = window.innerWidth
               altura = window.innerHeight
               canvas.width = largura * dpr
               canvas.height = altura * dpr
               ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

               cols = Math.ceil(largura / cs) + 1
               linhas = Math.ceil(altura / cs) + 1
               campo = new Float32Array((cols + 1) * (linhas + 1))
               lerCores()
          }

          // campo de altura: 3 oitavas de noise (fbm) normalizadas
          const calcularCampo = () => {
               const w = cols + 1
               for (let j = 0; j <= linhas; j++) {
                    for (let i = 0; i <= cols; i++) {
                         const x = i * cs * escala
                         const y = j * cs * escala
                         campo[j * w + i] =
                              (noise(x, y, t) +
                               0.5  * noise(x * 2, y * 2, t * 1.5) +
                               0.25 * noise(x * 4, y * 4, t * 2)) / 1.75
                    }
               }
          }

          // ponto de cruzamento de um nível em uma aresta, com interpolação linear
          const ponto = (aresta, x0, y0, a, b, c, d, nivel) => {
               switch (aresta) {
                    case 0:  return [x0 + ((nivel - a) / (b - a)) * cs, y0]
                    case 1:  return [x0 + cs, y0 + ((nivel - b) / (c - b)) * cs]
                    case 2:  return [x0 + ((nivel - d) / (c - d)) * cs, y0 + cs]
                    default: return [x0, y0 + ((nivel - a) / (d - a)) * cs]
               }
          }

          const desenhar = () => {
               ctx.clearRect(0, 0, largura, altura)
               calcularCampo()

               const w = cols + 1
               const comuns = new Path2D()
               const principais = new Path2D()
               const ouro = new Path2D()

               for (let j = 0; j < linhas; j++) {
                    for (let i = 0; i < cols; i++) {
                         const a = campo[j * w + i]            // topo-esquerda
                         const b = campo[j * w + i + 1]        // topo-direita
                         const c = campo[(j + 1) * w + i + 1]  // base-direita
                         const d = campo[(j + 1) * w + i]      // base-esquerda

                         const min = Math.min(a, b, c, d)
                         const max = Math.max(a, b, c, d)
                         const kMin = Math.ceil(min / espacamento)
                         const kMax = Math.floor(max / espacamento)
                         if (kMin > kMax) continue

                         const x0 = i * cs
                         const y0 = j * cs

                         for (let k = kMin; k <= kMax; k++) {
                              const nivel = k * espacamento
                              const caso =
                                   (a > nivel ? 8 : 0) | (b > nivel ? 4 : 0) |
                                   (c > nivel ? 2 : 0) | (d > nivel ? 1 : 0)

                              const alvo = douradas.includes(k)
                                   ? ouro
                                   : (((k % 4) + 4) % 4 === 0 ? principais : comuns)

                              for (const [e1, e2] of SEGMENTOS[caso]) {
                                   const [x1, y1] = ponto(e1, x0, y0, a, b, c, d, nivel)
                                   const [x2, y2] = ponto(e2, x0, y0, a, b, c, d, nivel)
                                   alvo.moveTo(x1, y1)
                                   alvo.lineTo(x2, y2)
                              }
                         }
                    }
               }

               ctx.lineWidth = 1
               ctx.lineCap = 'round'

               ctx.strokeStyle = corTraco
               ctx.globalAlpha = opacidade
               ctx.stroke(comuns)

               ctx.globalAlpha = opacidade * 1.8
               ctx.stroke(principais)

               ctx.strokeStyle = corOuro
               ctx.globalAlpha = 0.7
               ctx.lineWidth = 1.4
               ctx.stroke(ouro)

               ctx.globalAlpha = 1
          }

          // loop limitado a `fps` quadros por segundo
          const animar = (agora) => {
               frameId = requestAnimationFrame(animar)
               if (agora - ultimo < intervalo) return
               ultimo = agora
               desenhar()
               t += tempo * (intervalo / 16.67) // mantém a velocidade independente do fps
          }

          redimensionar()

          if (reduzirMovimento) {
               desenhar() // imagem estática para quem prefere menos movimento
          } else {
               frameId = requestAnimationFrame(animar)
          }

          const observador = new MutationObserver(() => {
               lerCores()
               if (reduzirMovimento) desenhar()
          })
          observador.observe(document.documentElement, {
               attributes: true,
               attributeFilter: ['class'],
          })

          const aoRedimensionar = () => {
               redimensionar()
               if (reduzirMovimento) desenhar()
          }
          window.addEventListener('resize', aoRedimensionar)

          return () => {
               cancelAnimationFrame(frameId)
               observador.disconnect()
               window.removeEventListener('resize', aoRedimensionar)
          }
     }, [tamanhoCelula, escala, tempo, espacamento, douradas, opacidade, fps])

     return <canvas ref={canvasRef} className="perlin-fundo" aria-hidden="true" />
}

// memo: só re-renderiza se as props mudarem de verdade
export default memo(PerlinFundo)