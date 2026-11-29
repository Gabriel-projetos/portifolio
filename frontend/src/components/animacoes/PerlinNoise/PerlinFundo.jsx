import { useEffect, useRef } from 'react'
import './perlinFundo.css'

/* ===== Perlin noise 3D (implementação clássica de Ken Perlin) ===== */
function criarPerlin() {
     const p = new Uint8Array(512)
     const base = Array.from({ length: 256 }, (_, i) => i)

     // embaralha a tabela de permutação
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

export default function PerlinFundo({
     quantidade = 450,     // número de partículas
     escala     = 0.0022,  // menor = curvas mais largas e suaves
     velocidade = 1.4,     // pixels por frame
     tempo      = 0.0006,  // velocidade com que o campo muda
     opacidade  = 0.22,    // opacidade máxima do traço (na ponta mais nova)
     rastro     = 40,      // quantas posições cada partícula lembra (tamanho do rastro)
}) {
     const canvasRef = useRef(null)

     useEffect(() => {
          const canvas = canvasRef.current
          const ctx = canvas.getContext('2d')
          const noise = criarPerlin()
          const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

          let largura = 0
          let altura = 0
          let particulas = []
          let t = 0
          let frameId = null
          let corTraco = '#ffffff'

          // o fundo vem do CSS; o JS só precisa da cor do traço
          const lerCores = () => {
               const css = getComputedStyle(document.documentElement)
               corTraco = css.getPropertyValue('--cor-texto').trim() || corTraco
          }

          const novaParticula = () => {
               const x = Math.random() * largura
               const y = Math.random() * altura
               return {
                    x,
                    y,
                    vida: 150 + Math.random() * 350,
                    historico: [{ x, y }],
               }
          }

          const redimensionar = () => {
               const dpr = Math.min(window.devicePixelRatio || 1, 2)
               largura = window.innerWidth
               altura = window.innerHeight
               canvas.width = largura * dpr
               canvas.height = altura * dpr
               ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
               particulas = Array.from({ length: quantidade }, novaParticula)
               lerCores()
          }

          const passo = () => {
               // limpa o canvas INTEIRO a cada frame: nada acumula entre frames
               ctx.clearRect(0, 0, largura, altura)

               ctx.strokeStyle = corTraco
               ctx.lineWidth = 1
               ctx.lineCap = 'round'

               for (const p of particulas) {
                    // move a partícula seguindo o ângulo dado pelo noise
                    const angulo = noise(p.x * escala, p.y * escala, t) * Math.PI * 4
                    p.x += Math.cos(angulo) * velocidade
                    p.y += Math.sin(angulo) * velocidade
                    p.vida -= 1

                    p.historico.push({ x: p.x, y: p.y })
                    if (p.historico.length > rastro) p.historico.shift()

                    // desenha o rastro em 4 faixas: do mais antigo (fraco) ao mais novo (forte)
                    const h = p.historico
                    const faixas = 4
                    const tam = Math.max(1, Math.floor((h.length - 1) / faixas))

                    for (let f = 0; f < faixas; f++) {
                         const inicio = f * tam
                         const fim = f === faixas - 1 ? h.length - 1 : (f + 1) * tam
                         if (inicio >= h.length - 1) break

                         ctx.globalAlpha = opacidade * ((f + 1) / faixas)
                         ctx.beginPath()
                         ctx.moveTo(h[inicio].x, h[inicio].y)
                         for (let i = inicio + 1; i <= fim; i++) {
                              ctx.lineTo(h[i].x, h[i].y)
                         }
                         ctx.stroke()
                    }

                    const saiu = p.x < 0 || p.x > largura || p.y < 0 || p.y > altura
                    if (saiu || p.vida <= 0) Object.assign(p, novaParticula())
               }

               ctx.globalAlpha = 1
               t += tempo
          }

          const animar = () => {
               passo()
               frameId = requestAnimationFrame(animar)
          }

          redimensionar()

          if (reduzirMovimento) {
               // quem prefere menos movimento recebe uma imagem estática
               for (let i = 0; i < rastro * 3; i++) passo()
          } else {
               frameId = requestAnimationFrame(animar)
          }

          // troca de tema: relê a cor do traço
          const observador = new MutationObserver(lerCores)
          observador.observe(document.documentElement, {
               attributes: true,
               attributeFilter: ['class'],
          })

          window.addEventListener('resize', redimensionar)

          return () => {
               cancelAnimationFrame(frameId)
               observador.disconnect()
               window.removeEventListener('resize', redimensionar)
          }
     }, [quantidade, escala, velocidade, tempo, opacidade, rastro])

     return <canvas ref={canvasRef} className="perlin-fundo" aria-hidden="true" />
}