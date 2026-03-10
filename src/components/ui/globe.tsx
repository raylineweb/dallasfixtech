import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { cn } from '@/lib/utils';
import { MapPin } from 'lucide-react';

type GlobeProps = {
    className?: string;
};

// Key city coordinates [lat, lng] that Dallas Fix Tech "serves"
const MARKERS = [
    { lat: 32.7767, lng: -96.797, label: 'Dallas, TX' },   // HQ
    { lat: 33.4484, lng: -112.074, label: 'Phoenix, AZ' },
    { lat: 29.7604, lng: -95.3698, label: 'Houston, TX' },
    { lat: 30.2672, lng: -97.7431, label: 'Austin, TX' },
    { lat: 35.4676, lng: -97.5164, label: 'Oklahoma City' },
    { lat: 36.1627, lng: -86.7816, label: 'Nashville, TN' },
    { lat: 30.3322, lng: -81.6557, label: 'Jacksonville, FL' },
];

function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta),
    );
}

export function Globe({ className }: GlobeProps) {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const W = mountRef.current.clientWidth;
        const H = mountRef.current.clientHeight;
        const R = Math.min(W, H) * 0.38;

        // Renderer
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(W, H);
        renderer.setClearColor(0x000000, 0);
        mountRef.current.appendChild(renderer.domElement);

        // Scene / Camera
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
        camera.position.z = R * 3.2;

        // Globe sphere (wireframe-style with dots as a texture approach)
        // We'll use a sphere with a dotted custom shader-like approach via points
        const SPHERE_SEGS = 48;
        const sphereGeo = new THREE.SphereGeometry(R, SPHERE_SEGS, SPHERE_SEGS);

        // Extract vertices to make a dotted surface
        const positions = sphereGeo.attributes['position'];
        const dotGeo = new THREE.BufferGeometry();
        const dotPositions: number[] = [];
        const divisor = 3; // thin out the dots
        for (let i = 0; i < positions.count; i += divisor) {
            dotPositions.push(
                positions.getX(i),
                positions.getY(i),
                positions.getZ(i),
            );
        }
        dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));

        const dotMat = new THREE.PointsMaterial({
            color: 0xa855f7,
            size: 1.8,
            transparent: true,
            opacity: 0.35,
            sizeAttenuation: true,
        });
        const dots = new THREE.Points(dotGeo, dotMat);
        scene.add(dots);

        // Latitude grid lines
        const lineMat = new THREE.LineBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.08,
        });

        const addCircle = (tiltAxis: THREE.Vector3, angle: number) => {
            const pts: THREE.Vector3[] = [];
            for (let i = 0; i <= 64; i++) {
                const a = (i / 64) * Math.PI * 2;
                pts.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0));
            }
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            const line = new THREE.Line(geo, lineMat);
            line.rotation.setFromQuaternion(
                new THREE.Quaternion().setFromAxisAngle(tiltAxis, angle),
            );
            scene.add(line);
        };

        // Lat lines at 0°, ±30°, ±60°
        [0, 30, -30, 60, -60].forEach((deg) => {
            const r2 = R * Math.cos((deg * Math.PI) / 180);
            const pts = [];
            for (let i = 0; i <= 64; i++) {
                const a = (i / 64) * Math.PI * 2;
                pts.push(
                    new THREE.Vector3(Math.cos(a) * r2, R * Math.sin((deg * Math.PI) / 180), Math.sin(a) * r2),
                );
            }
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            scene.add(new THREE.Line(geo, lineMat));
        });

        // Long lines (every 30°)
        for (let i = 0; i < 12; i++) {
            addCircle(new THREE.Vector3(0, 1, 0), (i * Math.PI) / 6);
        }

        // Marker dots
        const markerMat = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 6,
            transparent: true,
            opacity: 0.9,
            sizeAttenuation: true,
        });
        const markerGeo = new THREE.BufferGeometry();
        const markerPositions: number[] = [];
        MARKERS.forEach(({ lat, lng }) => {
            const v = latLngToVector3(lat, lng, R * 1.01);
            markerPositions.push(v.x, v.y, v.z);
        });
        markerGeo.setAttribute('position', new THREE.Float32BufferAttribute(markerPositions, 3));
        scene.add(new THREE.Points(markerGeo, markerMat));

        // Pulse ring on Dallas (index 0)
        const pulseGeo = new THREE.RingGeometry(R * 0.04, R * 0.06, 32);
        const pulseMat = new THREE.MeshBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.8,
            side: THREE.DoubleSide,
        });
        const pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
        const dallas = latLngToVector3(32.7767, -96.797, R * 1.02);
        pulseRing.position.copy(dallas);
        pulseRing.lookAt(new THREE.Vector3(0, 0, 0));
        scene.add(pulseRing);

        // Arc lines from Dallas to each other marker
        const arcMat = new THREE.LineBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.4,
        });
        const dallasVec = latLngToVector3(32.7767, -96.797, R);
        MARKERS.slice(1).forEach(({ lat, lng }) => {
            const endVec = latLngToVector3(lat, lng, R);
            const pts: THREE.Vector3[] = [];
            for (let t = 0; t <= 40; t++) {
                const p = dallasVec.clone().lerp(endVec, t / 40).normalize().multiplyScalar(R * (1 + 0.15 * Math.sin((t / 40) * Math.PI)));
                pts.push(p);
            }
            const arcGeo = new THREE.BufferGeometry().setFromPoints(pts);
            scene.add(new THREE.Line(arcGeo, arcMat));
        });

        // Ambient glow sphere
        const glowGeo = new THREE.SphereGeometry(R * 1.08, 32, 32);
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0x7c3aed,
            transparent: true,
            opacity: 0.04,
            side: THREE.BackSide,
        });
        scene.add(new THREE.Mesh(glowGeo, glowMat));

        // Auto-rotation
        const group = new THREE.Group();
        // Move everything into the group for rotation
        scene.children.slice().forEach((c) => {
            scene.remove(c);
            group.add(c);
        });
        scene.add(group);
        // Tilt slightly
        group.rotation.x = 0.15;

        let animId = 0;
        const animate = () => {
            animId = requestAnimationFrame(animate);
            group.rotation.y += 0.0015;
            // Pulse the ring
            pulseMat.opacity = 0.5 + 0.3 * Math.sin(Date.now() * 0.003);
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (!mountRef.current) return;
            const nW = mountRef.current.clientWidth;
            const nH = mountRef.current.clientHeight;
            camera.aspect = nW / nH;
            camera.updateProjectionMatrix();
            renderer.setSize(nW, nH);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animId);
            renderer.dispose();
            if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
                mountRef.current.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div
            ref={mountRef}
            className={cn('h-full w-full', className)}
            aria-label="Interactive 3D globe showing Dallas Fix Tech coverage area"
        />
    );
}

export function GlobeSection() {
    return (
        <section className="relative overflow-hidden border-t border-zinc-800/50 px-4 py-24 md:px-8 lg:px-16">
            {/* Faint purple sweep */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-purple-900/8 to-transparent"
            />

            <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
                {/* Left copy */}
                <div className="flex flex-col gap-6">
                    <div>
                        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-purple-400">
                            Coverage Area
                        </p>
                        <h2 className="text-4xl font-black tracking-tight text-white md:text-5xl">
                            Serving the Dallas
                            <br />
                            <span className="bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">
                                Metroplex &amp; Beyond
                            </span>
                        </h2>
                    </div>

                    <p className="max-w-md text-lg leading-relaxed text-zinc-400">
                        Headquartered in Dallas, TX — we offer walk-in, mail-in, and on-site
                        repair services across the DFW area, with remote IT support available
                        nationwide.
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { city: 'Dallas, TX', note: 'Our HQ' },
                            { city: 'Fort Worth', note: 'On-site available' },
                            { city: 'Plano / Frisco', note: 'Mail-in & pickup' },
                            { city: 'Nationwide', note: 'Remote IT support' },
                        ].map(({ city, note }) => (
                            <div
                                key={city}
                                className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3"
                            >
                                <MapPin className="h-4 w-4 flex-shrink-0 text-purple-400" />
                                <div>
                                    <p className="text-sm font-semibold text-white">{city}</p>
                                    <p className="text-xs text-zinc-500">{note}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <a
                        href="#contact"
                        className="inline-flex w-fit items-center gap-2 rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/30 transition hover:bg-purple-500 active:scale-95"
                    >
                        Schedule a Pickup
                    </a>
                </div>

                {/* Right globe */}
                <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-purple-600/5 blur-[60px]" />
                    <div className="h-[420px] w-full max-w-[480px]">
                        <Globe />
                    </div>
                </div>
            </div>
        </section>
    );
}
