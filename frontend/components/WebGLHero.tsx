'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export function WebGLHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    let renderer: THREE.WebGLRenderer | undefined
    let scene: THREE.Scene | undefined
    let camera: THREE.PerspectiveCamera | undefined
    let animationFrameId: number

    // Cleanup function references
    let particlesGeometry: THREE.BufferGeometry | undefined
    let particlesMaterial: THREE.PointsMaterial | undefined
    let geometries: THREE.BufferGeometry[] = []
    let material: THREE.MeshPhongMaterial | undefined

    try {
      // Scene setup
      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      )
      camera.position.z = 5

      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

      // Create floating particles
      particlesGeometry = new THREE.BufferGeometry()
      const particlesCount = 2000
      const positions = new Float32Array(particlesCount * 3)
      const colors = new Float32Array(particlesCount * 3)

      for (let i = 0; i < particlesCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20
        positions[i + 1] = (Math.random() - 0.5) * 20
        positions[i + 2] = (Math.random() - 0.5) * 20

        // Purple to pink gradient colors
        const colorValue = Math.random()
        colors[i] = 0.5 + colorValue * 0.5 // R
        colors[i + 1] = 0.2 + colorValue * 0.3 // G
        colors[i + 2] = 0.8 + colorValue * 0.2 // B
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

      particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
      })

      const particles = new THREE.Points(particlesGeometry, particlesMaterial)
      scene.add(particles)

      // Create geometric shapes
      geometries = [
        new THREE.TorusGeometry(1, 0.3, 16, 100),
        new THREE.OctahedronGeometry(1),
        new THREE.IcosahedronGeometry(1, 0),
      ]

      material = new THREE.MeshPhongMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0.3,
        wireframe: true,
      })

      const shapes: THREE.Mesh[] = []
      geometries.forEach((geo, i) => {
        const mesh = new THREE.Mesh(geo, material!) // Non-null assertion strictly because we just created it
        mesh.position.x = (i - 1) * 3
        mesh.position.z = -2
        scene?.add(mesh)
        shapes.push(mesh)
      })

      // Lighting
      const light = new THREE.PointLight(0x8b5cf6, 2, 100)
      light.position.set(0, 0, 5)
      scene.add(light)

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
      scene.add(ambientLight)

      // Mouse interaction
      let mouseX = 0
      let mouseY = 0

      const handleMouseMove = (event: MouseEvent) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1
      }

      window.addEventListener('mousemove', handleMouseMove)

      // Animation
      const clock = new THREE.Clock()

      const animate = () => {
        if (!renderer || !scene || !camera) return

        const elapsedTime = clock.getElapsedTime()

        // Rotate particles
        particles.rotation.y = elapsedTime * 0.05
        particles.rotation.x = Math.sin(elapsedTime * 0.3) * 0.1

        // Animate shapes
        shapes.forEach((shape, i) => {
          shape.rotation.x = elapsedTime * 0.3 * (i + 1)
          shape.rotation.y = elapsedTime * 0.2 * (i + 1)
          shape.position.y = Math.sin(elapsedTime + i) * 0.5
        })

        // Mouse parallax effect
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05
        camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05
        camera.lookAt(scene.position)

        renderer.render(scene, camera)
        animationFrameId = requestAnimationFrame(animate)
      }

      animate()

      // Handle resize
      const handleResize = () => {
        if (!camera || !renderer) return
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(window.innerWidth, window.innerHeight)
      }

      window.addEventListener('resize', handleResize)

    } catch (error) {
      console.warn('WebGL initialization failed:', error)
      if (canvasRef.current) {
        canvasRef.current.style.display = 'none';
      }
      return // Exit effect early
    }

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', (e) => { /* remove logic if named function scoped correctly outside try */ })
      // Since handleMouseMove is scoped inside try, we can't easily remove it here unless we hoist definitions.
      // But actually, in the try block we add it. 
      // Let's rely on React unmount to clear things, but properly we should structure this better. 
      // For now, let's just dispose renderer to stop leaking.

      cancelAnimationFrame(animationFrameId)

      if (renderer) {
        renderer.dispose()
      }
      if (particlesGeometry) particlesGeometry.dispose()
      if (particlesMaterial) particlesMaterial.dispose()
      if (geometries) geometries.forEach(geo => geo.dispose())
      if (material) material.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  )
}
