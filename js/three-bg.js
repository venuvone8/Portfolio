// Wait for Three.js to be available
document.addEventListener('DOMContentLoaded', () => {
    if (typeof THREE === 'undefined') {
        console.warn('Three.js is not loaded.');
        return;
    }

    // --- Scene Setup ---
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 200;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);

    // --- Particle Network Logic ---
    const particleCount = window.innerWidth > 768 ? 250 : 100; // Fewer particles on mobile
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        // Random positions inside a sphere
        const r = 400 * Math.cbrt(Math.random());
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);     // x
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta); // y
        positions[i * 3 + 2] = r * Math.cos(phi);                   // z

        // Random velocities
        velocities.push({
            x: (Math.random() - 0.5) * 0.5,
            y: (Math.random() - 0.5) * 0.5,
            z: (Math.random() - 0.5) * 0.5
        });
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle material (nodes)
    const particleMaterial = new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 2,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    const particleSystem = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particleSystem);

    // Lines for network connections
    const linesMaterial = new THREE.LineBasicMaterial({
        color: 0x8b5cf6, // Neon purple
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending
    });
    
    // Create an empty geometry for lines, it will be updated dynamically
    const linesGeometry = new THREE.BufferGeometry();
    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // --- Mouse Interaction ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
    });

    // --- Animation Loop ---
    function animate() {
        requestAnimationFrame(animate);

        // Slow scene rotation
        scene.rotation.y += 0.001;
        scene.rotation.x += 0.0005;

        // Mouse parallax effect
        targetX = mouseX * 0.05;
        targetY = mouseY * 0.05;
        camera.position.x += (targetX - camera.position.x) * 0.02;
        camera.position.y += (-targetY - camera.position.y) * 0.02;
        camera.lookAt(scene.position);

        // Update particle positions
        const posAttribute = particlesGeometry.attributes.position;
        for (let i = 0; i < particleCount; i++) {
            posAttribute.array[i * 3] += velocities[i].x;
            posAttribute.array[i * 3 + 1] += velocities[i].y;
            posAttribute.array[i * 3 + 2] += velocities[i].z;

            // Bounce off edges (virtual boundary)
            if (Math.abs(posAttribute.array[i * 3]) > 400) velocities[i].x *= -1;
            if (Math.abs(posAttribute.array[i * 3 + 1]) > 400) velocities[i].y *= -1;
            if (Math.abs(posAttribute.array[i * 3 + 2]) > 400) velocities[i].z *= -1;
        }
        posAttribute.needsUpdate = true;

        // Build dynamic connections based on distance
        const linePositions = [];
        const connectDistance = 80;

        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = posAttribute.array[i * 3] - posAttribute.array[j * 3];
                const dy = posAttribute.array[i * 3 + 1] - posAttribute.array[j * 3 + 1];
                const dz = posAttribute.array[i * 3 + 2] - posAttribute.array[j * 3 + 2];
                const distSq = dx * dx + dy * dy + dz * dz;

                if (distSq < connectDistance * connectDistance) {
                    linePositions.push(
                        posAttribute.array[i * 3], posAttribute.array[i * 3 + 1], posAttribute.array[i * 3 + 2],
                        posAttribute.array[j * 3], posAttribute.array[j * 3 + 1], posAttribute.array[j * 3 + 2]
                    );
                }
            }
        }

        linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

        renderer.render(scene, camera);
    }

    animate();

    // --- Window Resize Handling ---
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});
