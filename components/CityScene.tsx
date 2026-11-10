"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Fixed full-screen rainy cyberpunk city. Scroll progress drives a camera
 * that descends from the sky into the street. Rendered at low resolution on
 * purpose (lo-fi pixels): lower PR for speed, raise it for sharpness.
 */
export default function CityScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const altRef = useRef<HTMLSpanElement>(null);
  const distRef = useRef<HTMLSpanElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowEnd = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    // phones and weak machines get a lighter scene
    const isMobile = window.matchMedia("(max-width: 768px)").matches || lowEnd;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
    } catch {
      setFailed(true); // no WebGL: show the static fallback instead
      return;
    }
    const PR = isMobile ? 0.4 : 0.55;
    renderer.setPixelRatio(PR);

    const FOG = new THREE.Color(0x0d0b22);
    const DENS = 0.011;
    const scene = new THREE.Scene();
    scene.background = FOG.clone();
    scene.fog = new THREE.FogExp2(FOG.getHex(), DENS);
    const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 600);

    const rng = (s: number) => () => {
      s |= 0; s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const R = rng(2070);
    const PAL = [0x00ff88, 0xff2bd6, 0x22d3ee, 0xff9a3c, 0xff3355];

    /* ---- buildings ---- */
    type B = { cx: number; cz: number; sx: number; sy: number; sz: number; s: number; row: number };
    const blds: B[] = [];
    for (const s of [-1, 1]) for (const row of [0, 1]) {
      let z = 130;
      while (z > -330) {
        const w = 6 + R() * 9;
        const d = row ? 18 + R() * 10 : 11 + R() * 6;
        const h = row ? 45 + R() * 130 : 16 + Math.pow(R(), 1.6) * 65;
        const inner = row ? 27 + R() * 4 : 9.6;
        blds.push({ cx: s * (inner + d / 2), cz: z - w / 2, sx: d, sy: h, sz: w, s, row });
        z -= w + (R() < 0.18 ? 4 + R() * 5 : 0.6);
      }
    }
    const TINTS = [[0.35, 0.4, 0.7], [0.5, 0.3, 0.7], [0.3, 0.5, 0.6], [0.6, 0.35, 0.55]];
    const tint = new Float32Array(blds.length * 3);
    const seed = new Float32Array(blds.length);
    blds.forEach((_, i) => { tint.set(TINTS[(R() * TINTS.length) | 0], i * 3); seed[i] = R() * 10; });

    const uTime = { value: 0 };
    const uFlash = { value: 0 };
    const uTint = { value: new THREE.Vector3() };
    const tintTarget = new THREE.Vector3();
    const mkBMat = (dim: number) =>
      new THREE.ShaderMaterial({
        side: THREE.DoubleSide,
        uniforms: { uTime, uFlash, uTint, uDim: { value: dim }, uFogCol: { value: FOG }, uDens: { value: DENS } },
        vertexShader: `
          attribute vec3 aTint; attribute float aSeed;
          varying vec3 vWorld, vN, vTint; varying float vSeed, vDist;
          void main(){
            vec4 w = modelMatrix * instanceMatrix * vec4(position,1.);
            vWorld = w.xyz; vN = normal; vTint = aTint; vSeed = aSeed;
            vec4 mv = viewMatrix * w; vDist = length(mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform float uTime, uFlash, uDim, uDens; uniform vec3 uFogCol, uTint;
          varying vec3 vWorld, vN, vTint; varying float vSeed, vDist;
          float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          void main(){
            vec3 col;
            if (abs(vN.y) > .5) { col = vec3(.03,.03,.06) + vTint*.04; }
            else {
              float u = abs(vN.x) > .5 ? vWorld.z : vWorld.x;
              vec2 g = vec2(u/1.7, vWorld.y/2.4); vec2 c = floor(g); vec2 f = fract(g);
              float m = step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.78);
              float r = h21(c + vSeed*17.);
              float lit = step(.66, r);
              float k = h21(c*1.7 + vSeed*5.);
              vec3 wc = k<.5 ? vec3(1.,.74,.38) : k<.72 ? vec3(.15,.85,1.) : k<.88 ? vec3(1.,.15,.75) : vec3(.5,1.,.7);
              float fl = .85 + .15*sin(uTime*(2.+r*6.) + r*50.);
              vec3 wall = vTint * (.10 + .10*smoothstep(0.,60.,vWorld.y));
              col = wall + m*lit*wc*fl*.8;
            }
            col += uFlash * .22 * vec3(.6,.7,1.);
            col += uTint * (.04 + .13 * smoothstep(0., 40., vWorld.y));
            col *= uDim;
            float fg = 1. - exp(-pow(uDens*vDist, 2.));
            gl_FragColor = vec4(mix(col, uFogCol, fg), 1.);
          }`,
      });
    const bGeo = new THREE.BoxGeometry(1, 1, 1);
    bGeo.setAttribute("aTint", new THREE.InstancedBufferAttribute(tint, 3));
    bGeo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 1));
    const city = new THREE.InstancedMesh(bGeo, mkBMat(1), blds.length);
    const m4 = new THREE.Matrix4();
    blds.forEach((b, i) => { m4.makeScale(b.sx, b.sy, b.sz).setPosition(b.cx, b.sy / 2, b.cz); city.setMatrixAt(i, m4); });
    city.frustumCulled = false;
    const cityRef = new THREE.InstancedMesh(bGeo, mkBMat(0.5), blds.length);
    cityRef.instanceMatrix = city.instanceMatrix;
    cityRef.scale.y = -1;
    cityRef.frustumCulled = false;
    scene.add(city, cityRef);

    /* ---- neon signs ---- */
    const glowTex = (() => {
      const c = document.createElement("canvas"); c.width = 64; c.height = 128;
      const x = c.getContext("2d")!; x.fillStyle = "#fff"; x.shadowColor = "#fff"; x.shadowBlur = 14;
      x.fillRect(18, 22, 28, 84);
      return new THREE.CanvasTexture(c);
    })();
    const signs = blds.filter((b) => b.row === 0).flatMap((b) => {
      const n = R() < 0.8 ? 1 + (R() < 0.35 ? 1 : 0) : 0;
      return Array.from({ length: n }, () => ({
        x: b.s * 9.4, y: 5 + R() * Math.max(4, Math.min(b.sy, 48) - 10), z: b.cz + (R() - 0.5) * b.sz * 0.7,
        w: 1.6 + R() * 2.6, h: 4 + R() * 10, ry: b.s > 0 ? -Math.PI / 2 : Math.PI / 2, c: PAL[(R() * PAL.length) | 0],
      }));
    });
    const mkSigns = (flip: boolean) => {
      const mat = new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, signs.length);
      const d = new THREE.Object3D(); const col = new THREE.Color();
      signs.forEach((s, i) => {
        d.position.set(s.x, flip ? -s.y : s.y, s.z); d.rotation.set(0, s.ry, 0); d.scale.set(s.w, s.h, 1); d.updateMatrix();
        mesh.setMatrixAt(i, d.matrix); mesh.setColorAt(i, col.setHex(s.c).multiplyScalar(flip ? 0.5 : 1.3));
      });
      mesh.frustumCulled = false; mesh.renderOrder = 3;
      return mesh;
    };
    scene.add(mkSigns(false), mkSigns(true));

    /* ---- hanging brand signs ---- */
    const brand = [
      { text: "TV_TECH", color: "#00ff88", z: -55, y: 21 },
      { text: "LEAD_FLOW", color: "#ff2bd6", z: -125, y: 17 },
      { text: "LET'S_TALK", color: "#22d3ee", z: -205, y: 15 },
    ];
    const drawSign = (cv: HTMLCanvasElement, text: string, color: string) => {
      const x = cv.getContext("2d")!; x.clearRect(0, 0, cv.width, cv.height);
      x.font = "800 120px Orbitron, monospace"; x.textAlign = "center"; x.textBaseline = "middle";
      x.shadowColor = color; x.shadowBlur = 36; x.fillStyle = color; x.fillText(text, cv.width / 2, cv.height / 2 + 6);
      x.shadowBlur = 0; x.strokeStyle = color; x.lineWidth = 6; x.strokeRect(10, 10, cv.width - 20, cv.height - 20);
    };
    const brandTex = brand.map((b) => {
      const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 256;
      const tex = new THREE.CanvasTexture(cv); drawSign(cv, b.text, b.color);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const mk = (flip: boolean) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(16, 4), mat);
        m.position.set(0, flip ? -b.y : b.y, b.z); if (flip) m.scale.y = -1; m.renderOrder = 4; return m;
      };
      scene.add(mk(false), mk(true));
      return { cv, tex, b };
    });
    // Orbitron is loaded by next/font; redraw once the font is ready
    document.fonts?.load("800 120px Orbitron").then(() => brandTex.forEach(({ cv, tex, b }) => { drawSign(cv, b.text, b.color); tex.needsUpdate = true; }));

    /* ---- wet street ---- */
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(300, 700), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uFogCol: { value: FOG }, uDens: { value: DENS } },
      vertexShader: `varying vec3 vWorld; varying float vDist;
        void main(){ vec4 w = modelMatrix*vec4(position,1.); vWorld = w.xyz; vec4 mv = viewMatrix*w; vDist = length(mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform vec3 uFogCol; uniform float uDens; varying vec3 vWorld; varying float vDist;
        float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
        void main(){
          vec2 p = vWorld.xz;
          vec3 col = vec3(.02,.02,.045);
          col += step(abs(p.x), .14) * step(.5, fract(p.y/6.)) * vec3(.95,.8,.25) * .45;
          col += step(abs(abs(p.x)-8.4), .09) * vec3(.1,.7,.9) * .5;
          col += step(.965, h21(floor(p * vec2(2., .5)))) * vec3(.2,.3,.6) * .5;
          float fg = 1. - exp(-pow(uDens*vDist, 2.));
          gl_FragColor = vec4(mix(col, uFogCol, fg), .7);
        }`,
    }));
    ground.rotation.x = -Math.PI / 2; ground.position.z = -100; ground.renderOrder = 1;
    scene.add(ground);

    /* ---- rain ---- */
    const RN = isMobile ? 2800 : 6000;
    const rp = new Float32Array(RN * 6), re = new Float32Array(RN * 2), rs = new Float32Array(RN * 2);
    for (let i = 0; i < RN; i++) {
      const x = R() * 80, y = R() * 70, z = R() * 120, sp = 38 + R() * 22;
      for (let v = 0; v < 2; v++) { rp.set([x, y, z], (i * 2 + v) * 3); re[i * 2 + v] = v; rs[i * 2 + v] = sp; }
    }
    const rg = new THREE.BufferGeometry();
    rg.setAttribute("position", new THREE.BufferAttribute(rp, 3));
    rg.setAttribute("aEnd", new THREE.BufferAttribute(re, 1));
    rg.setAttribute("aSpd", new THREE.BufferAttribute(rs, 1));
    const uCam = { value: new THREE.Vector3() };
    const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime, uCam },
      vertexShader: `uniform float uTime; uniform vec3 uCam; attribute float aEnd, aSpd; varying float vA;
        void main(){
          vec3 p = position;
          p.x = mod(p.x - uCam.x + 40., 80.) - 40. + uCam.x;
          p.z = mod(p.z - uCam.z + 60., 120.) - 60. + uCam.z;
          p.y = mod(p.y - uTime*aSpd, 70.) - 35. + uCam.y;
          p.y += aEnd*1.2; p.x += aEnd*.14;
          vec4 mv = viewMatrix*vec4(p,1.);
          vA = (1. - smoothstep(8., 50., length(mv.xyz))) * step(-.5, p.y);
          gl_Position = projectionMatrix*mv;
        }`,
      fragmentShader: `varying float vA; void main(){ gl_FragColor = vec4(.6,.8,1., .4*vA); }`,
    }));
    rain.frustumCulled = false; rain.renderOrder = 5;
    scene.add(rain);

    /* ---- flying cars ---- */
    const CN = isMobile ? 40 : 90;
    const cp = new Float32Array(CN * 3), cc = new Float32Array(CN * 3), cs = new Float32Array(CN);
    const carCol = [[1, 0.85, 0.6], [1, 0.2, 0.25], [0.3, 0.9, 1], [1, 0.2, 0.8]];
    for (let i = 0; i < CN; i++) {
      cp.set([(R() - 0.5) * 44, 7 + R() * 45, 120 - R() * 440], i * 3);
      cc.set(carCol[(R() * carCol.length) | 0], i * 3);
      cs[i] = (R() < 0.5 ? -1 : 1) * (14 + R() * 26);
    }
    const carG = new THREE.BufferGeometry();
    carG.setAttribute("position", new THREE.BufferAttribute(cp, 3));
    carG.setAttribute("color", new THREE.BufferAttribute(cc, 3));
    const dot = (() => {
      const c = document.createElement("canvas"); c.width = c.height = 32;
      const x = c.getContext("2d")!; const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, "#fff"); g.addColorStop(0.4, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = g; x.fillRect(0, 0, 32, 32); return new THREE.CanvasTexture(c);
    })();
    const cars = new THREE.Points(carG, new THREE.PointsMaterial({ size: 2.4, map: dot, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    cars.frustumCulled = false; cars.renderOrder = 6;
    scene.add(cars);

    /* ---- camera path (sky -> street) ---- */
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const camPath = new THREE.CatmullRomCurve3([V(0, 115, 85), V(0, 72, 45), V(0, 32, 5), V(0, 9, -30), V(0, 3.4, -75), V(0, 3.2, -140), V(0, 3.2, -205)]);
    const lookPath = new THREE.CatmullRomCurve3([V(0, 0, 25), V(0, 6, -10), V(0, 10, -55), V(0, 9, -95), V(0, 9, -150), V(0, 10, -215), V(0, 10, -300)]);

    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
    resize();
    addEventListener("resize", resize);
    const mouse = { x: 0, y: 0, cx: 0, cy: 0 };
    const onTint = (e: Event) => {
      const hex = (e as CustomEvent<string | null>).detail;
      if (!hex) { tintTarget.set(0, 0, 0); return; }
      const c = new THREE.Color(hex); tintTarget.set(c.r, c.g, c.b);
    };
    addEventListener("city:tint", onTint);
    const onMove = (e: PointerEvent) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; };
    addEventListener("pointermove", onMove);

    let prog = 0, flash = 0, nextFlash = 5, raf = 0, last = performance.now(), elapsed = 0;
    const tmp = new THREE.Vector3(), lk = new THREE.Vector3();
    const maxScroll = () => Math.max(1, document.documentElement.scrollHeight - innerHeight);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (!reduce) elapsed += dt;
      const t = elapsed;
      const target = Math.min(1, Math.max(0, scrollY / maxScroll()));
      prog += (target - prog) * (1 - Math.pow(0.001, dt));
      mouse.cx += (mouse.x - mouse.cx) * 0.05; mouse.cy += (mouse.y - mouse.cy) * 0.05;

      camPath.getPoint(prog, tmp); lookPath.getPoint(prog, lk);
      const street = 1 - Math.min(1, tmp.y / 40);
      camera.position.set(tmp.x + mouse.cx * 3 * street + Math.sin(t * 0.5) * 0.25 * street, tmp.y + Math.sin(t * 0.7) * 0.1 * street, tmp.z);
      camera.lookAt(lk.x + mouse.cx * 6, lk.y - mouse.cy * 3, lk.z);
      camera.rotation.z = Math.sin(t * 0.3) * 0.01 * street;

      uTint.value.lerp(tintTarget, 1 - Math.pow(0.002, dt));
      uTime.value = t; uCam.value.copy(camera.position);

      if (!reduce) {
        if (t > nextFlash) { flash = 1; nextFlash = t + 6 + Math.random() * 9; }
        flash *= 0.88;
        uFlash.value = flash > 0.02 ? flash * (Math.random() > 0.3 ? 1 : 0.4) : 0;
        const a = carG.attributes.position.array as Float32Array;
        for (let i = 0; i < CN; i++) {
          a[i * 3 + 2] += cs[i] * dt;
          if (a[i * 3 + 2] > 130) a[i * 3 + 2] = -320; else if (a[i * 3 + 2] < -320) a[i * 3 + 2] = 130;
        }
        carG.attributes.position.needsUpdate = true;
      }

      if (hudRef.current) hudRef.current.style.opacity = document.documentElement.scrollHeight - scrollY - innerHeight < 700 ? "0" : "1";
      if (altRef.current) altRef.current.textContent = "ALT " + String(Math.round(camera.position.y * 2.5)).padStart(3, "0") + "m";
      if (distRef.current) distRef.current.textContent = "DIST " + String(Math.max(0, Math.round(85 - camera.position.z))).padStart(3, "0") + "m";
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    // stop rendering while the tab is hidden, resume without a time jump
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    document.addEventListener("visibilitychange", onVisibility);
    // GPU reset / context lost: fall back instead of freezing on a black canvas
    const onLost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(raf); setFailed(true); };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      removeEventListener("city:tint", onTint);
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 w-full h-full -z-10 [image-rendering:pixelated] [filter:contrast(1.08)_saturate(1.2)] ${failed ? "hidden" : ""}`}
      />
      {failed && (
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-grid-pattern bg-grid [background-color:#0a0a0f]"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(0,255,136,.12), transparent 60%), radial-gradient(ellipse at 80% 100%, rgba(255,43,214,.1), transparent 55%)" }}
        />
      )}
      <div
        ref={hudRef}
        aria-hidden="true"
        className={`fixed right-4 bottom-4 z-30 transition-opacity duration-300 bg-background/70 px-2 py-1 hidden sm:flex gap-6 font-label text-xs tracking-wide text-accent pointer-events-none ${failed ? "sm:hidden" : ""}`}
      >
        <span ref={altRef}>ALT 000m</span>
        <span>RAIN 100%</span>
        <span ref={distRef}>DIST 000m</span>
      </div>
    </>
  );
}
