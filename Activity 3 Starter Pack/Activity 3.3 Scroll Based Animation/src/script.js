import * as THREE from 'three'
import * as dat from 'lil-gui'
import gsap from 'gsap'

/**
 * Debug
 */
const gui = new dat.GUI()

const parameters = {
    materialColor: '#ffeded'
}

/* gui
    .addColor(parameters, 'materialColor')
 */
/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Test cube
 */

/* const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshBasicMaterial({ color: '#ff0000' })
)
scene.add(cube) */

const textureLoader = new THREE.TextureLoader()
const gradientTexture = textureLoader.load('/textures/gradients/3.jpg')
gradientTexture.magFilter = THREE.NearestFilter

const material = new THREE.MeshToonMaterial({
    color: parameters.materialColor,
    gradientMap: gradientTexture
})

const mesh1 = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.4, 16, 60),
    /* new THREE.MeshBasicMaterial({ color: '#ff0000' }) */
    material
)

const mesh2 = new THREE.Mesh(
    new THREE.ConeGeometry(1, 2, 32),
    /* new THREE.MeshBasicMaterial({ color: '#ff0000' }) */
    material
)

const mesh3 = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.35, 100, 16),
    /* new THREE.MeshBasicMaterial({ color: '#ff0000' }) */
    material
)

mesh1.position.x = 2
mesh2.position.x = -2
mesh3.position.x = 2

const objectsDistance = 4
mesh1.position.y = -objectsDistance * 0
mesh2.position.y = -objectsDistance * 1
mesh3.position.y = -objectsDistance * 2 

//For Rotations
/* scene.add = [mesh1, mesh2, mesh3] */
scene.add(mesh1, mesh2, mesh3)
const sectionMeshes = [mesh1, mesh2, mesh3]

//Particles
const particlesCount = 200
const positions = new Float32Array(particlesCount * 3)


for (let i = 0; i < particlesCount; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 10
    positions[i * 3 + 1] = Math.random()  * 0.5 - Math.random() * objectsDistance * sectionMeshes.length
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10
}

const particlesGeomtery = new THREE.BufferGeometry()
particlesGeomtery.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.03,
    color: parameters.materialColor,
    sizeAttenuation: true
})

const particles = new THREE.Points(particlesGeomtery, particlesMaterial)
scene.add(particles) 


const directionalLight = new THREE.DirectionalLight('#ffffff', 1)
directionalLight.position.set(1, 1, 0)
scene.add(directionalLight)

gui.addColor(parameters, 'materialColor').onChange(() => {
    material.color.set(parameters.materialColor)
})

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//Camera Scroll Animation
let scrollY = window.scrollY
window.addEventListener('scroll', () =>
{
    scrollY = window.scrollY

})

const cursor = {
    x: 0,
    y: 0
}

/* const parallaxX = cursor.x * 0.5
const parallaxY = -cursor.y * 0.5
 */
window.addEventListener('mousemove', (event) =>
{
    cursor.x = event.clientX / sizes.width - 0.5
    cursor.y = event.clientY / sizes.height - 0.5
    console.log(cursor)
})

/* const cameraGroup = new THREE.Group()
scene.add(cameraGroup)
cameraGroup.add(camera)

cameraGroup.position.x += (cursor.x - cameraGroup) * 5 * deltaTime
cameraGroup.position.y += (cursor.y - cameraGroup) * 5 * deltaTime */

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
*/

//Group
const cameraGroup = new THREE.Group()
scene.add(cameraGroup)

// Base camera
const camera = new THREE.PerspectiveCamera(35, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 6
cameraGroup.add(camera)

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
renderer.setClearAlpha(0)

//Trigger the Scroll Sections
let currentSection = 0

window.addEventListener('scroll', () => {
    const newSection = Math.round(scrollY / sizes.height)
    if (newSection != currentSection) {
        currentSection = newSection

        gsap.to(
            sectionMeshes[currentSection].rotation,
            {
                duration: 1.5,
                ease: 'power2.inOut',
                x: '+=6',
                y: '+=3',
                z: '+=1.5'
            }
        )
    }
})

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    const sectionMeshes = [mesh1, mesh2, mesh3]
    for (const mesh of sectionMeshes) {
        mesh.rotation.x =elapsedTime * 0.1
        mesh.rotation.y =elapsedTime * 0.12
    }

    camera.position.y = -scrollY / sizes.height * objectsDistance

    const parallaxX = cursor.x * 0.5
    const parallaxY = -cursor.y * 0.5
    cameraGroup.position.x = parallaxX
    cameraGroup.position.y = parallaxY

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()