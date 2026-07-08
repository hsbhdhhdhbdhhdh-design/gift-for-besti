// ===================================
// Gift For Bestie ❤️
// 3D Love Animation
// Part - 1
// ===================================

// Canvas
const canvas = document.getElementById("canvas");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.z = 30;

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x000000);

// Resize Handler
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ===================================
// HEART GEOMETRY
// ===================================
const heartGeometry = new THREE.BufferGeometry();
const particleCount = 5000;
const positions = [];

for (let i = 0; i < particleCount; i++) {
    const t = Math.random() * Math.PI * 2;
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = 13 * Math.cos(t)
            - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t)
            - Math.cos(4 * t);

    x *= 0.7;
    y *= 0.7;
    const z = (Math.random() - 0.5) * 3;
    positions.push(x, y, z);
}

heartGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
);

const heartMaterial = new THREE.PointsMaterial({
    color: 0xff3366,
    size: 0.18,
    transparent: true,
    opacity: 0.9
});
heartMaterial.depthWrite = false;
heartMaterial.blending = THREE.AdditiveBlending;

const heart = new THREE.Points(heartGeometry, heartMaterial);
scene.add(heart);

// ===================================
// STARS
// ===================================
const starGeometry = new THREE.BufferGeometry();
const starVertices = [];

for (let i = 0; i < 3000; i++) {
    starVertices.push(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200
    );
}

starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starVertices, 3)
);

const starMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.25,
    transparent: true,
    opacity: 0.8
});

const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// ===================================
// SPARKLE PARTICLES
// ===================================
const sparkleGeometry = new THREE.BufferGeometry();
const sparkleVertices = [];

for (let i = 0; i < 1500; i++) {
    sparkleVertices.push(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40
    );
}

sparkleGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(sparkleVertices, 3)
);

const sparkleMaterial = new THREE.PointsMaterial({
    color: 0xffccff,
    size: 0.15,
    transparent: true,
    opacity: 0.9
});

const sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
scene.add(sparkles);

// ===================================
// ROSE PETALS
// ===================================
const petalGeometry = new THREE.BufferGeometry();
const petalVertices = [];

for (let i = 0; i < 500; i++) {
    petalVertices.push(
        (Math.random() - 0.5) * 50,
        Math.random() * 40,
        (Math.random() - 0.5) * 50
    );
}

petalGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(petalVertices, 3)
);

const petalMaterial = new THREE.PointsMaterial({
    color: 0xff6699,
    size: 0.25,
    transparent: true,
    opacity: 0.8
});

const petals = new THREE.Points(petalGeometry, petalMaterial);
scene.add(petals);

// ===================================
// PHOTO LOADER
// ===================================
const loader = new THREE.TextureLoader();
const photoFiles = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpeg",
    "images/photo4.jpeg"
];
const photos = [];

photoFiles.forEach((file, index) => {
    const texture = loader.load(file);
    const material = new THREE.SpriteMaterial({
        map: texture,
        transparent: true
    });
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(4, 4, 1);
    scene.add(sprite);
    photos.push(sprite);
});

// ===================================
// ANIMATION LOOP (সব অবজেক্ট তৈরির পর)
// ===================================
function animate() {
    requestAnimationFrame(animate);

    // Heart Rotation
    heart.rotation.y += 0.005;
    heart.rotation.x += 0.002;

    // Floating Effect
    heart.position.y = Math.sin(Date.now() * 0.001) * 0.5;

    // Stars Rotation
    stars.rotation.y += 0.0008;
    stars.rotation.x += 0.0003;

    // Premium Camera Effect
    camera.position.x = Math.sin(Date.now() * 0.0003) * 5;
    camera.position.y = Math.cos(Date.now() * 0.0003) * 2;
    camera.position.z = 30 + Math.sin(Date.now() * 0.001) * 3;
    camera.lookAt(heart.position);

    // Photo Animation (হার্টের চারপাশে ঘুরবে)
    photos.forEach((photo, index) => {
        const angle = Date.now() * 0.0005 + (index / photos.length) * Math.PI * 2;
        photo.position.x = Math.cos(angle) * 12;
        photo.position.y = Math.sin(angle) * 12;
        photo.position.z = Math.sin(angle) * 3;
    });

    // Sparkle Animation
    sparkles.rotation.x += 0.001;
    sparkles.rotation.y += 0.002;
    sparkles.rotation.z += 0.0015;

    // Heart Pulse Effect
    const scale = 1 + Math.sin(Date.now() * 0.003) * 0.05;
    heart.scale.set(scale, scale, scale);

    // Petal Animation (নিচের দিকে পড়বে)
    petals.rotation.y += 0.001;
    petals.position.y -= 0.05; // পড়ার গতি একটু বাড়ানো হয়েছে

    if (petals.position.y < -20) {
        petals.position.y = 20; // আবার উপর থেকে শুরু হবে
    }

    // Heart Color Effect (HSL রঙের খেলা)
    heartMaterial.color.setHSL((Date.now() * 0.0001) % 1, 1, 0.6);

    renderer.render(scene, camera);
}

// একদম শেষে অ্যানিমেশন শুরু হবে
animate();