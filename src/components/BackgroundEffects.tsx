import React, { useEffect, useRef } from 'react'

export function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      
      ctx.scale(dpr, dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
    }

    setCanvasSize()

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      alpha: number
      targetAlpha: number
      pulseSpeed: number

      constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth
        this.y = Math.random() * canvasHeight
        this.size = Math.random() * 1.5 + 0.5
        this.speedX = (Math.random() * 0.3 - 0.15) * (this.size / 2)
        this.speedY = (Math.random() * 0.3 - 0.15) * (this.size / 2)
        
        const colors = [
          'rgba(197, 165, 114, 0.3)',
          'rgba(232, 232, 232, 0.2)',
          'rgba(0, 86, 210, 0.2)',
          'rgba(212, 0, 0, 0.2)',
          'rgba(138, 154, 91, 0.2)',
        ]
        this.color = colors[Math.floor(Math.random() * colors.length)]
        
        this.alpha = Math.random() * 0.3 + 0.1
        this.targetAlpha = this.alpha
        this.pulseSpeed = Math.random() * 0.02 + 0.005
      }

      update(canvasWidth: number, canvasHeight: number) {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvasWidth) {
          this.x = 0
        } else if (this.x < 0) {
          this.x = canvasWidth
        }

        if (this.y > canvasHeight) {
          this.y = 0
        } else if (this.y < 0) {
          this.y = canvasHeight
        }

        this.alpha += (this.targetAlpha - this.alpha) * this.pulseSpeed
        
        if (Math.abs(this.targetAlpha - this.alpha) < 0.01) {
          this.targetAlpha = Math.random() * 0.3 + 0.1
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        ctx.save()
        ctx.globalAlpha = this.alpha
        
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size * 2
        )
        
        if (this.color.includes('197, 165, 114')) {
          gradient.addColorStop(0, 'rgba(197, 165, 114, 0.8)')
          gradient.addColorStop(1, 'rgba(197, 165, 114, 0)')
        } else if (this.color.includes('0, 86, 210')) {
          gradient.addColorStop(0, 'rgba(0, 86, 210, 0.8)')
          gradient.addColorStop(1, 'rgba(0, 86, 210, 0)')
        } else {
          const baseColor = this.color.match(/rgba\((\d+), (\d+), (\d+)/)
          if (baseColor) {
            const [_, r, g, b] = baseColor
            gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.8)`)
            gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
          }
        }

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
        ctx.fill()
        
        ctx.restore()
      }
    }

    const particles: Particle[] = []
    const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000))

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle(canvas.width, canvas.height))
    }

    let animationId: number
    let lastTime = 0
    const fps = 60
    const interval = 1000 / fps

    function animate(timestamp: number) {
      if (!canvas || !ctx) return

      if (timestamp - lastTime >= interval) {
        ctx.fillStyle = 'rgba(13, 13, 13, 0.05)'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        ctx.strokeStyle = 'rgba(197, 165, 114, 0.05)'
        ctx.lineWidth = 0.3

        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const distance = Math.sqrt(dx * dx + dy * dy)

            if (distance < 100) {
              ctx.beginPath()
              ctx.moveTo(particles[i].x, particles[i].y)
              ctx.lineTo(particles[j].x, particles[j].y)
              ctx.stroke()
            }
          }
        }

        particles.forEach(particle => {
          particle.update(canvas.width, canvas.height)
          particle.draw(ctx)
        })

        lastTime = timestamp
      }

      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    let resizeTimeout: number
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = window.setTimeout(() => {
        setCanvasSize()
      }, 100)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
      clearTimeout(resizeTimeout)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}