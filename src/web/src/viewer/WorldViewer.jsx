import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { getFallbackColor, loadMinecraftAssets } from './AssetLoader.js';

export default function WorldViewer({ state }) {
  const mountRef = useRef(null);
  const [cameraMode, setCameraMode] = useState('third'); // 'first' | 'third'
  const cameraModeRef = useRef('third');
  const stateRef = useRef(state);

  useEffect(() => {
    cameraModeRef.current = cameraMode;
  }, [cameraMode]);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#78a7ff');
    scene.fog = new THREE.Fog('#78a7ff', 28, 72);

    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / Math.max(1, container.clientHeight), 0.1, 150);
    camera.position.set(12, 75, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: false });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const hemi = new THREE.HemisphereLight('#ffffff', '#444444', 1.1);
    scene.add(hemi);
    const dir = new THREE.DirectionalLight('#fff8e7', 0.8);
    dir.position.set(20, 40, 15);
    scene.add(dir);

    // Bot player model (visible in third-person)
    const botGroup = new THREE.Group();
    const bodyMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 1.4, 0.3),
      new THREE.MeshLambertMaterial({ color: '#38bdf8' })
    );
    bodyMesh.position.y = 0.7;
    const headMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.5, 0.5),
      new THREE.MeshLambertMaterial({ color: '#facc15' })
    );
    headMesh.position.y = 1.65;
    botGroup.add(bodyMesh, headMesh);
    scene.add(botGroup);

    // Entities & path groups
    const entityGroup = new THREE.Group();
    scene.add(entityGroup);
    let pathLine = null;
    let chunkMesh = null;
    let ghostGroup = new THREE.Group();
    scene.add(ghostGroup);

    const worker = new Worker(new URL('./ChunkMesher.worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => {
      const { posArr, normArr, colArr, idxArr } = e.data;
      if (chunkMesh) {
        chunkMesh.geometry.dispose();
        scene.remove(chunkMesh);
      }
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      geom.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
      geom.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      geom.setIndex(new THREE.BufferAttribute(idxArr, 1));
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
      chunkMesh = new THREE.Mesh(geom, mat);
      scene.add(chunkMesh);
    };

    loadMinecraftAssets();

    const meshTimer = setInterval(() => {
      const blocks = stateRef.current?.worldBlocks;
      if (!blocks || blocks.length === 0) return;
      const colors = {};
      for (const b of blocks) {
        if (!colors[b.name]) colors[b.name] = getFallbackColor(b.name);
      }
      worker.postMessage({ blocks, colors });
    }, 800);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const s = stateRef.current;
      const snap = s?.snapshot;

      if (snap?.connected && snap.position) {
        const { x, y, z } = snap.position;
        botGroup.position.set(x, y, z);
        botGroup.rotation.y = snap.yaw || 0;

        if (cameraModeRef.current === 'first') {
          botGroup.visible = false;
          controls.enabled = false;
          camera.position.set(x, y + 1.62, z);
          const yaw = snap.yaw || 0;
          const pitch = snap.pitch || 0;
          const lx = x - Math.sin(yaw) * Math.cos(pitch);
          const ly = y + 1.62 + Math.sin(pitch);
          const lz = z - Math.cos(yaw) * Math.cos(pitch);
          camera.lookAt(lx, ly, lz);
        } else {
          botGroup.visible = true;
          controls.enabled = true;
          controls.target.set(x, y + 1.0, z);
          controls.update();
        }
      }

      // Render nearby entities
      while (entityGroup.children.length > 0) {
        const c = entityGroup.children.pop();
        c.geometry?.dispose();
      }
      for (const ent of snap?.nearbyEntities || []) {
        const box = new THREE.Mesh(
          new THREE.BoxGeometry(0.6, ent.isHostile ? 1.8 : 0.9, 0.6),
          new THREE.MeshLambertMaterial({ color: ent.isHostile ? '#ef4444' : '#22c55e' })
        );
        box.position.set(ent.position.x, ent.position.y + 0.6, ent.position.z);
        entityGroup.add(box);
      }

      // Render planned path
      if (pathLine) {
        pathLine.geometry.dispose();
        scene.remove(pathLine);
        pathLine = null;
      }
      const pathNodes = s?.currentPath || [];
      if (pathNodes.length > 1) {
        const pts = pathNodes.map((n) => new THREE.Vector3(n.x + 0.5, n.y + 0.15, n.z + 0.5));
        const geom = new THREE.BufferGeometry().setFromPoints(pts);
        pathLine = new THREE.Line(geom, new THREE.LineBasicMaterial({ color: '#38bdf8' }));
        scene.add(pathLine);
      }

      // Render blueprint ghost blocks if building
      while (ghostGroup.children.length > 0) {
        const c = ghostGroup.children.pop();
        c.geometry?.dispose();
      }
      for (const gb of s?.ghostBlocks || []) {
        const m = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.95, 0.95),
          new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.35, wireframe: false })
        );
        m.position.set(gb.x + 0.5, gb.y + 0.5, gb.z + 0.5);
        ghostGroup.add(m);
      }

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(meshTimer);
      window.removeEventListener('resize', onResize);
      worker.terminate();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="panel" style={{ position: 'relative', height: 360, padding: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 8, left: 8, zIndex: 10, display: 'flex', gap: 6 }}>
        <button
          className={`btn ${cameraMode === 'third' ? 'primary' : ''}`}
          onClick={() => setCameraMode('third')}
        >
          3rd Person / Orbit
        </button>
        <button
          className={`btn ${cameraMode === 'first' ? 'primary' : ''}`}
          onClick={() => setCameraMode('first')}
        >
          1st Person
        </button>
      </div>
      <div ref={mountRef} style={{ width: '100%', height: '100%', minHeight: 240 }} />
    </div>
  );
}
