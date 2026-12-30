import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Studio HDRI reflections for liquid-metal & glass realism
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // Rich sapphire-gold-cyan studio lights
    const ambient = new THREE.AmbientLight(0x94a3b8, 0.45);
    scene.add(ambient);

    const goldKey = new THREE.PointLight(0xf5b942, 58, 28);
    goldKey.position.set(5, 4, 6);
    scene.add(goldKey);

    const cyanRim = new THREE.PointLight(0x38bdf8, 48, 28);
    cyanRim.position.set(-5.5, -3, 5);
    scene.add(cyanRim);

    const indigoFill = new THREE.PointLight(0x818cf8, 36, 26);
    indigoFill.position.set(0, 5, -4);
    scene.add(indigoFill);

    // Main Scroll-Choreographed 3D Sculpture Group
    const sculpture = new THREE.Group();
    const isDesktop = window.innerWidth >= 960;
    sculpture.position.set(isDesktop ? 2.65 : 0, 0.1, 0);
    scene.add(sculpture);

    // 1. Living Sculpted Liquid-Sapphire Chrome Core
    const blobGeo = new THREE.SphereGeometry(1.08, 96, 96);
    const basePositions = new Float32Array(blobGeo.attributes.position.array);
    const blobMat = new THREE.MeshPhysicalMaterial({
      color: 0x172554,
      emissive: 0x0f172a,
      emissiveIntensity: 0.45,
      metalness: 0.92,
      roughness: 0.11,
      clearcoat: 1.0,
      clearcoatRoughness: 0.07,
      envMapIntensity: 1.75,
    });
    const blobMesh = new THREE.Mesh(blobGeo, blobMat);
    sculpture.add(blobMesh);

    // 2. Refracting Frosted-Glass Torus Ring
    const glassRingGeo = new THREE.TorusGeometry(1.68, 0.105, 48, 128);
    const glassRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      ior: 1.48,
      thickness: 0.65,
      envMapIntensity: 1.65,
    });
    const glassRing = new THREE.Mesh(glassRingGeo, glassRingMat);
    glassRing.rotation.x = Math.PI * 0.34;
    glassRing.rotation.y = Math.PI * 0.18;
    sculpture.add(glassRing);

    // 3. Precision Brushed-Gold Orbital Ring
    const goldRingGeo = new THREE.TorusGeometry(2.08, 0.028, 32, 140);
    const goldRingMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5b942,
      emissive: 0x452605,
      emissiveIntensity: 0.45,
      metalness: 0.95,
      roughness: 0.18,
      clearcoat: 0.5,
      envMapIntensity: 1.8,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldRing.rotation.x = -Math.PI * 0.26;
    goldRing.rotation.y = Math.PI * 0.38;
    sculpture.add(goldRing);

    // 4. Electric Cyan Fine Meridian Ring
    const cyanRingGeo = new THREE.TorusGeometry(2.42, 0.015, 24, 140);
    const cyanRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.55,
      metalness: 0.9,
      roughness: 0.2,
    });
    const cyanRing = new THREE.Mesh(cyanRingGeo, cyanRingMat);
    cyanRing.rotation.x = Math.PI * 0.48;
    cyanRing.rotation.z = Math.PI * 0.12;
    sculpture.add(cyanRing);

    // 5. Orbiting Metallic Spheres
    const goldOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 40, 40),
      new THREE.MeshPhysicalMaterial({
        color: 0xf5b942,
        metalness: 0.88,
        roughness: 0.16,
        clearcoat: 0.9,
      })
    );
    const cyanOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 36, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        metalness: 0.86,
        roughness: 0.14,
        clearcoat: 1.0,
      })
    );
    const indigoOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 32, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0x818cf8,
        metalness: 0.86,
        roughness: 0.16,
        clearcoat: 1.0,
      })
    );
    sculpture.add(goldOrb, cyanOrb, indigoOrb);

    // 6. Full-Viewport 3D Depth Particle Field (fly-through on scroll)
    const particleCount = 190;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xf5b942),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 26;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;

      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.058,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Interactive cursor & smooth scroll choreography
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      const desktop = window.innerWidth >= 960;
      sculpture.scale.setScalar(desktop ? 1 : 0.7);
    };

    onResize();
    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      smoothScroll += (targetScroll - smoothScroll) * 0.06;

      // Living organic surface wave on central core
      const posAttr = blobGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const ix = i * 3;
        const bx = basePositions[ix];
        const by = basePositions[ix + 1];
        const bz = basePositions[ix + 2];

        const disp =
          1 +
          0.115 * Math.sin(bx * 2.4 + t * 1.15) * Math.cos(by * 2.2 - t * 0.9) +
          0.07 * Math.sin(bz * 3.0 + t * 1.4);

        posAttr.array[ix] = bx * disp;
        posAttr.array[ix + 1] = by * disp;
        posAttr.array[ix + 2] = bz * disp;
      }
      posAttr.needsUpdate = true;
      blobGeo.computeVertexNormals();

      // Dynamic S-curve 3D glide across the page as user scrolls
      const desktop = window.innerWidth >= 960;
      const targetX = desktop ? Math.cos(smoothScroll * Math.PI * 2.2) * 2.75 : 0;
      const targetY = Math.sin(t * 0.85) * 0.16 - Math.sin(smoothScroll * Math.PI) * 0.7;
      const targetZ = -Math.sin(smoothScroll * Math.PI) * 2.2;

      sculpture.position.x += (targetX - sculpture.position.x) * 0.06;
      sculpture.position.y += (targetY - sculpture.position.y) * 0.06;
      sculpture.position.z += (targetZ - sculpture.position.z) * 0.06;

      sculpture.rotation.y = t * 0.18 + smoothScroll * Math.PI * 2.4 + pointer.x * 0.35;
      sculpture.rotation.x = smoothScroll * 0.65 - pointer.y * 0.25;

      glassRing.rotation.z = t * 0.24;
      goldRing.rotation.z = -t * 0.19;
      cyanRing.rotation.y = t * 0.14;

      // Orbiting satellites
      goldOrb.position.set(
        Math.cos(t * 0.68) * 2.08,
        Math.sin(t * 0.68) * 1.2,
        Math.sin(t * 0.68) * 1.5
      );
      cyanOrb.position.set(
        Math.cos(-t * 0.82 + 2.2) * 1.68,
        Math.sin(-t * 0.82 + 2.2) * 1.42,
        Math.cos(-t * 0.82 + 2.2) * 0.96
      );
      indigoOrb.position.set(
        Math.sin(t * 0.54 + 1.0) * 2.42,
        Math.cos(t * 0.54 + 1.0) * 0.78,
        Math.cos(t * 0.54 + 1.0) * 2.15
      );

      // Dynamic sweeping key light
      goldKey.position.x = 5 + Math.cos(t * 0.55) * 1.8;
      goldKey.position.y = 3.8 + Math.sin(t * 0.45) * 1.4;

      // 3D Starfield fly-through & parallax
      particles.rotation.y = t * 0.02 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.05 + smoothScroll * 0.45;
      particles.position.z = smoothScroll * 4.5;

      // Smooth 3D camera parallax
      camera.position.x += (pointer.x * 0.5 - camera.position.x) * 0.04;
      camera.position.y += (pointer.y * 0.35 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      [
        blobGeo,
        glassRingGeo,
        goldRingGeo,
        cyanRingGeo,
        goldOrb.geometry,
        cyanOrb.geometry,
        indigoOrb.geometry,
        particlesGeo,
      ].forEach((g) => g.dispose());

      [
        blobMat,
        glassRingMat,
        goldRingMat,
        cyanRingMat,
        goldOrb.material,
        cyanOrb.material,
        indigoOrb.material,
        particlesMat,
      ].forEach((m) => m.dispose());

      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="scene-3d-fullscreen" aria-hidden="true" />;
}
