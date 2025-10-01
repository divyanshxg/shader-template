import './style.css'

import { Renderer, Camera, Transform, Plane, Program, Mesh, Vec2 } from 'ogl'
import vertexShaderSource from './shaders/vertex.glsl'
import fragmentShaderSource from './shaders/fragment.glsl'
import { Pane } from 'tweakpane'


export default class App {
  constructor() {

    this.mouse = {
      hold: false,
      first: true,
      x: 0,
      y: 0,
      dx: 0, // this is more like dragging accumulation
      dy: 0,
      prevX: 0,
      prevY: 0
    }

    this.createRenderer()
    this.createCamera()
    this.createScene()

    this.createMesh()
    this.addGui()

    this.onResize()

    this.update()

    this.addEventListeners()
  }

  createRenderer() {
    this.renderer = new Renderer()

    this.gl = this.renderer.gl
    this.gl.clearColor(1, 1, 1, 1)

    document.body.appendChild(this.gl.canvas)
  }

  createCamera() {
    this.camera = new Camera(this.gl)
    this.camera.fov = 45
    this.camera.position.z = 20
  }


  createScene() {
    this.scene = new Transform()
  }


  createMesh() {
    const plane = new Plane(this.gl);
    const program = new Program(this.gl, {
      vertex: vertexShaderSource,
      fragment: fragmentShaderSource,
      uniforms: {
        uTime: {
          value: 0
        },
        uMouseDrag: {
          value: new Vec2(0, 0)
        },
        uResolution: {
          value: new Vec2(0, 0)
        },
        p1: {
          value: 0
        },
        p2: {
          value: 0
        },
        p3: {
          value: 0
        },
        p4: {
          value: 0
        },
        p5: {
          value: 0
        }
      }
    })

    this.mesh = new Mesh(this.gl, {
      geometry: plane,
      program: program
    })
    this.mesh.setParent(this.scene)
  }

  addGui() {
    const pane = new Pane()
    const PARAMS = {
      p1: 0,
      p2: 0,
      p3: 0,
      p4: 0,
      p5: 0,
    }

    const progress = pane.addFolder({ title: "Progress" })

    progress.addBinding(PARAMS, 'p1', { min: -1, max: 1, step: 0.001 }).on("change", (e) => {
      this.mesh.program.uniforms.p1.value = e.value
    })
    progress.addBinding(PARAMS, 'p2', { min: -1, max: 1, step: 0.001 }).on("change", (e) => {
      this.mesh.program.uniforms.p2.value = e.value
    })
    progress.addBinding(PARAMS, 'p3', { min: -1, max: 1, step: 0.001 }).on("change", (e) => {
      this.mesh.program.uniforms.p3.value = e.value
    })
    progress.addBinding(PARAMS, 'p4', { min: -1, max: 1, step: 0.001 }).on("change", (e) => {
      this.mesh.program.uniforms.p4.value = e.value
    })
    progress.addBinding(PARAMS, 'p5', { min: -1, max: 1, step: 0.001 }).on("change", (e) => {
      this.mesh.program.uniforms.p5.value = e.value
    })

  }

  /**
   * Events.
   */
  onTouchDown(event) {
    this.mouse.hold = true;

    this.mouse.x = event.x / window.innerWidth;
    this.mouse.y = 1.0 - event.y / window.innerHeight;

    this.mouse.prevX = this.mouse.x;
    this.mouse.prevY = this.mouse.y;

  }

  onTouchMove(event) {
    if (this.mouse.hold) {
      // Update current position
      this.mouse.x = event.x / window.innerWidth;
      this.mouse.y = 1.0 - event.y / window.innerHeight;

      // Compute delta from last frame
      const deltaX = this.mouse.x - this.mouse.prevX;
      const deltaY = this.mouse.y - this.mouse.prevY;

      this.mouse.dx += deltaX;
      this.mouse.dy += deltaY;

      this.mouse.prevX = this.mouse.x;
      this.mouse.prevY = this.mouse.y;

      this.mesh.program.uniforms.uMouseDrag.value = new Vec2(this.mouse.dx * 2, this.mouse.dy * 2);

    }

  }

  onTouchUp(event) {
    this.mouse.hold = false;
  }

  onWheel(event) {

  }

  /**
   * Resize.
   */
  onResize() {
    const dpr = 1
    this.screen = {
      height: window.innerHeight,
      width: window.innerWidth
    }

    this.gl.canvas.width = window.innerWidth * dpr;
    this.gl.canvas.height = window.innerHeight * dpr;
    this.renderer.setSize(this.screen.width, this.screen.height)

    this.camera.perspective({
      aspect: this.gl.canvas.width / this.gl.canvas.height
    })

    const fov = this.camera.fov * (Math.PI / 180)
    const height = 2 * Math.tan(fov / 2) * this.camera.position.z
    const width = height * this.camera.aspect

    this.viewport = {
      height,
      width
    }
    this.mesh.program.uniforms.uResolution.value = new Vec2(this.viewport.width, this.viewport.height)

    this.mesh.scale.set(this.viewport.width, this.viewport.height, 1.)
  }

  /**
   * Update.
   */
  update() {
    this.renderer.render({
      scene: this.scene,
      camera: this.camera
    })

    this.mesh.program.uniforms.uTime.value += 0.02
    window.requestAnimationFrame(this.update.bind(this))
  }

  /**
   * Listeners.
   */
  addEventListeners() {
    window.addEventListener('resize', this.onResize.bind(this))

    window.addEventListener('mousewheel', this.onWheel.bind(this))
    window.addEventListener('wheel', this.onWheel.bind(this))

    window.addEventListener('mousedown', this.onTouchDown.bind(this))
    window.addEventListener('mousemove', this.onTouchMove.bind(this))
    window.addEventListener('mouseup', this.onTouchUp.bind(this))

    window.addEventListener('touchstart', this.onTouchDown.bind(this))
    window.addEventListener('touchmove', this.onTouchMove.bind(this))
    window.addEventListener('touchend', this.onTouchUp.bind(this))
  }
}

new App()
