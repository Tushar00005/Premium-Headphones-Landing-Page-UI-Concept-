import './style.css'
import Lenis from 'lenis'

// Initialize Lenis
const lenis = new Lenis({
  duration: 1.5,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Canvas Scrollytelling implementation
const canvas = document.getElementById('hero-canvas')
const context = canvas.getContext('2d')

const frameCount = 240
const currentFrame = index => (
  `/assets/headphones%20frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
)

const images = []
const airpods = {
  frame: 0
}

// Preload images
for (let i = 1; i <= frameCount; i++) {
  const img = new Image()
  img.src = currentFrame(i)
  images.push(img)
}

function updateCanvas(index) {
  const img = images[index]
  if (!img || !img.complete) return

  const canvasWidth = canvas.width
  const canvasHeight = canvas.height
  const imgWidth = img.width
  const imgHeight = img.height

  // Cover object-fit behavior for canvas
  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight)
  const x = (canvasWidth / 2) - (imgWidth / 2) * scale
  const y = (canvasHeight / 2) - (imgHeight / 2) * scale

  context.clearRect(0, 0, canvasWidth, canvasHeight)
  context.drawImage(img, x, y, imgWidth * scale, imgHeight * scale)
}

function resizeCanvas() {
  canvas.width = window.innerWidth * window.devicePixelRatio
  canvas.height = window.innerHeight * window.devicePixelRatio
  updateCanvas(Math.floor(airpods.frame))
}

window.addEventListener('resize', resizeCanvas)
resizeCanvas()

// Link scroll to canvas frame
lenis.on('scroll', ({ scroll, limit, velocity, progress }) => {
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(progress * frameCount)
  )

  airpods.frame = frameIndex
  updateCanvas(frameIndex)

  // Change logo text when scroll is complete
  const logo = document.querySelector('.logo')
  const navBtn = document.getElementById('nav-preorder-btn')
  if (progress >= 0.99) {
    logo.style.opacity = '0'
    navBtn.style.opacity = '0'
  } else {
    logo.style.opacity = '1'
    navBtn.style.opacity = '1'
    logo.textContent = 'Sony wh-1000m6 black'
    logo.classList.remove('black')
  }
})

// Initial draw wait for first image
images[0].onload = () => updateCanvas(0)

// Intersection Observer for Content Reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelector('.content').classList.add('visible')
    } else {
      entry.target.querySelector('.content').classList.remove('visible')
    }
  })
}, { threshold: 0.5 })

// Observer for navbar styling in section-4
const navbarObserver = new IntersectionObserver((entries) => {
  const navbar = document.querySelector('.navbar')
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navbar.classList.add('black')
    } else {
      navbar.classList.remove('black')
    }
  })
}, { threshold: 0.1 })

document.querySelectorAll('.scroll-section').forEach(section => {
  observer.observe(section)
})

// Observe section-4 for navbar styling
navbarObserver.observe(document.getElementById('section-4'))

// Handle Pre-Order Button
document.getElementById('preorder-btn').addEventListener('click', () => {
  window.location.href = '/login.html'
})

// Handle Nav Pre-Order Button
document.getElementById('nav-preorder-btn').addEventListener('click', () => {
  window.location.href = '/login.html'
})
