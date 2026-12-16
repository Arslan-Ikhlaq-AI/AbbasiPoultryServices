import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import Scene from '@/components/site/scene';
import type { BirdKind } from '@/site/content';

type Look = {
    feathers: string;
    neck: string;
    tail: string;
    wing: string;
    size: number;
    /** How wide the body is. */
    girth: number;
    /** How long the legs are. */
    legs: number;
    comb: number;
    /** How high the tail stands. */
    lift: number;
};

const LOOKS: Record<BirdKind, Look> = {
    broiler: {
        feathers: '#ffffff',
        neck: '#ffffff',
        tail: '#f1f4fa',
        wing: '#e9eef8',
        size: 1,
        girth: 1.2,
        legs: 0.42,
        comb: 0.75,
        lift: 0,
    },
    breeder: {
        feathers: '#f7ead0',
        neck: '#f0d6a4',
        tail: '#12306e',
        wing: '#ecd5aa',
        size: 1.13,
        girth: 1.05,
        legs: 0.62,
        comb: 1.2,
        lift: 0.22,
    },
    layer: {
        feathers: '#b8622a',
        neck: '#cf7a37',
        tail: '#7d3c17',
        wing: '#9c4e1f',
        size: 0.92,
        girth: 0.88,
        legs: 0.6,
        comb: 0.95,
        lift: 0.14,
    },
};

/** One smooth shape from tail tip to crown: rings of changing size along a curved spine. */
function hull(look: Look) {
    const l = look.lift;
    // x, y along the bird, then half-height and half-width of the ring there.
    const spine: [number, number, number, number][] = [
        [-1.42, 1.0 + l, 0.05, 0.03],
        [-1.24, 0.86 + l, 0.3, 0.1],
        [-0.98, 0.58 + l * 0.6, 0.42, 0.24],
        [-0.62, 0.24 + l * 0.2, 0.58, 0.46],
        [-0.16, 0.04, 0.7, 0.62],
        [0.3, 0.08, 0.66, 0.6],
        [0.62, 0.34, 0.5, 0.46],
        [0.8, 0.74, 0.33, 0.31],
        [0.9, 1.12, 0.25, 0.23],
        [1.0, 1.4, 0.25, 0.22],
        [1.05, 1.58, 0.16, 0.15],
        [1.06, 1.66, 0.02, 0.02],
    ];
    const path = new THREE.CatmullRomCurve3(
        spine.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    );
    const radii = new THREE.CatmullRomCurve3(
        spine.map(([, , h, w]) => new THREE.Vector3(h, w, 0)),
    );
    const rings = 34;
    const sides = 18;
    const positions: number[] = [];
    const colors: number[] = [];
    const index: number[] = [];
    const feathers = new THREE.Color(look.feathers);
    const neck = new THREE.Color(look.neck);
    const tail = new THREE.Color(look.tail);

    for (let r = 0; r <= rings; r++) {
        const t = r / rings;
        const p = path.getPoint(t);
        const { x: h, y: w } = radii.getPoint(t);
        const along = path.getTangent(t);
        const girth =
            1 + (look.girth - 1) * Math.sin(Math.PI * Math.min(t * 1.4, 1));
        const color = feathers
            .clone()
            .lerp(tail, 1 - THREE.MathUtils.smoothstep(t, 0.14, 0.24))
            .lerp(neck, THREE.MathUtils.smoothstep(t, 0.56, 0.68));

        for (let s = 0; s <= sides; s++) {
            const a = (s / sides) * Math.PI * 2;
            const up = Math.cos(a) * Math.max(h, 0.01);
            positions.push(
                p.x - along.y * up,
                p.y + along.x * up,
                Math.sin(a) * Math.max(w, 0.01) * girth,
            );
            colors.push(color.r, color.g, color.b);
        }
    }

    for (let r = 0; r < rings; r++) {
        for (let s = 0; s < sides; s++) {
            const a = r * (sides + 1) + s;
            const b = a + sides + 1;
            index.push(a, a + 1, b, b, a + 1, b + 1);
        }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    g.setIndex(index);
    g.computeVertexNormals();

    return g;
}

const RED = '#e2321f';
const BEAK = '#f5a014';

function Bird({ kind }: { kind: BirdKind }) {
    const look = LOOKS[kind];
    const bird = useRef<THREE.Group>(null);
    const born = useRef<number | null>(null);
    const body = useMemo(() => hull(look), [look]);

    useFrame(({ clock }) => {
        if (!bird.current) {
            return;
        }

        born.current ??= clock.elapsedTime;
        const age = clock.elapsedTime - born.current;
        // Pops in with a small overshoot, then breathes.
        const grow = 1 - Math.exp(-7 * age) * Math.cos(9 * age);
        bird.current.scale.setScalar(look.size * Math.max(grow, 0.001));
        bird.current.rotation.z = Math.sin(clock.elapsedTime * 1.6) * 0.018;
    });

    return (
        <group ref={bird} position-y={0}>
            <group position-y={0.62 + look.legs}>
                <mesh geometry={body} castShadow receiveShadow>
                    <meshStandardMaterial
                        vertexColors
                        flatShading
                        roughness={0.85}
                        side={THREE.DoubleSide}
                    />
                </mesh>

                {[1, -1].map((side) => (
                    <group key={side}>
                        <mesh
                            position={[-0.2, 0.14, side * 0.55 * look.girth]}
                            rotation={[side * -0.12, side * 0.12, -0.2]}
                            scale={[0.66, 0.4, 0.14]}
                            castShadow
                        >
                            <icosahedronGeometry args={[1, 2]} />
                            <meshStandardMaterial
                                color={look.wing}
                                flatShading
                                roughness={0.9}
                            />
                        </mesh>
                        <mesh position={[1.1, 1.44, side * 0.19]}>
                            <sphereGeometry args={[0.042, 12, 12]} />
                            <meshStandardMaterial
                                color="#0b1530"
                                roughness={0.2}
                            />
                        </mesh>
                        <mesh
                            position={[1.13, 1.13, side * 0.07]}
                            scale={[0.6, 1.15 * look.comb, 0.5]}
                        >
                            <icosahedronGeometry args={[0.13, 1]} />
                            <meshStandardMaterial color={RED} flatShading />
                        </mesh>

                        {/* Leg and toes */}
                        <group position={[0.06, -0.58, side * 0.27]}>
                            <mesh position-y={-look.legs / 2} castShadow>
                                <cylinderGeometry
                                    args={[0.055, 0.045, look.legs + 0.1, 8]}
                                />
                                <meshStandardMaterial color={BEAK} />
                            </mesh>
                            {[-0.5, 0, 0.5, Math.PI].map((angle) => (
                                <mesh
                                    key={angle}
                                    position={[
                                        Math.cos(angle) * 0.13,
                                        -look.legs - 0.01,
                                        Math.sin(angle) * 0.13,
                                    ]}
                                    rotation={[0, -angle, Math.PI / 2]}
                                >
                                    <coneGeometry
                                        args={[
                                            0.035,
                                            angle > 3 ? 0.18 : 0.3,
                                            6,
                                        ]}
                                    />
                                    <meshStandardMaterial color={BEAK} />
                                </mesh>
                            ))}
                        </group>
                    </group>
                ))}

                <mesh
                    position={[1.33, 1.36, 0]}
                    rotation-z={-Math.PI / 2 - 0.15}
                >
                    <coneGeometry args={[0.085, 0.28, 6]} />
                    <meshStandardMaterial color={BEAK} flatShading />
                </mesh>

                {/* Comb */}
                {[
                    [0.86, 1.62, 0.1],
                    [0.97, 1.71, 0.125],
                    [1.09, 1.72, 0.115],
                    [1.19, 1.64, 0.085],
                ].map(([x, y, r]) => (
                    <mesh
                        key={x}
                        position={[x, y + (look.comb - 0.75) * 0.06, 0]}
                        scale={[look.comb, look.comb * 1.35, look.comb * 0.45]}
                    >
                        <icosahedronGeometry args={[r, 1]} />
                        <meshStandardMaterial color={RED} flatShading />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

/** Turns slowly by itself; drag to turn it by hand. */
function Turntable({ kind }: { kind: BirdKind }) {
    const table = useRef<THREE.Group>(null);
    const drag = useRef<{ x: number; from: number } | null>(null);
    const angle = useRef(-0.45);

    useFrame(({ clock }) => {
        if (table.current) {
            const sway = drag.current
                ? 0
                : Math.sin(clock.elapsedTime * 0.5) * 0.35;
            table.current.rotation.y = THREE.MathUtils.lerp(
                table.current.rotation.y,
                angle.current + sway,
                0.09,
            );
        }
    });

    return (
        <>
            <mesh
                visible={false}
                position={[0, 1.6, 1.8]}
                onPointerDown={(event) => {
                    drag.current = { x: event.clientX, from: angle.current };
                    (event.target as Element).setPointerCapture(
                        event.pointerId,
                    );
                }}
                onPointerMove={(event) => {
                    if (drag.current) {
                        angle.current =
                            drag.current.from +
                            (event.clientX - drag.current.x) * 0.011;
                    }
                }}
                onPointerUp={() => {
                    drag.current = null;
                }}
                onPointerCancel={() => {
                    drag.current = null;
                }}
            >
                <planeGeometry args={[14, 10]} />
            </mesh>
            <group ref={table} rotation-y={-0.45}>
                <Bird key={kind} kind={kind} />
            </group>
        </>
    );
}

export default function BirdScene({ kind }: { kind: BirdKind }) {
    return (
        <Scene
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            camera={{ fov: 30, position: [0, 0.9, 8.2] }}
        >
            <hemisphereLight args={['#ffffff', '#aebfe2', 1.7]} />
            <directionalLight
                position={[2.4, 8, 4]}
                intensity={2}
                color="#fff3e0"
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-3}
                shadow-camera-right={3}
                shadow-camera-top={4}
                shadow-camera-bottom={-2}
                shadow-bias={-0.0008}
            />
            <group position={[-0.05, -1.45, 0]}>
                <Turntable kind={kind} />
                <mesh rotation-x={-Math.PI / 2} receiveShadow>
                    <circleGeometry args={[6, 48]} />
                    <shadowMaterial transparent opacity={0.16} />
                </mesh>
            </group>
        </Scene>
    );
}
