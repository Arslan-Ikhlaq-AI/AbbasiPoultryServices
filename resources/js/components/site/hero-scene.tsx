import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import Scene from '@/components/site/scene';

const NAVY = '#12306e';
const ORANGE = '#f67412';
const GOLD = '#f5b014';
const HAZE = '#f6e2c6';

/** How fast the road passes, in units per second. */
const SPEED = 5.5;
/** The landscape repeats every TILE units, so it can scroll forever. */
const TILE = 72;

/** A repeatable "random" number between 0 and 1. */
const random = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;

    return x - Math.floor(x);
};

type RidgeShape = { z: number; depth: number; height: number; seed: number };

/** Height of a ridge at a point. Built from waves that repeat every TILE, so tiles join without a seam. */
function ridgeHeight(shape: RidgeShape, x: number, z: number) {
    const u = (x / TILE) * Math.PI * 2;
    const v = (z - (shape.z - shape.depth / 2)) / shape.depth;
    const s = shape.seed;
    const waves =
        0.5 +
        0.26 * Math.sin(2 * u + s + v * 2) +
        0.18 * Math.sin(5 * u + s * 2.3 - v * 3) +
        0.12 * Math.sin(9 * u + s * 4.1 + v * 5);

    return Math.max(0, waves) * shape.height * Math.sin(Math.PI * v) ** 0.8;
}

function Moving({
    speed = SPEED,
    children,
}: {
    speed?: number;
    children: React.ReactNode;
}) {
    const group = useRef<THREE.Group>(null);

    useFrame(({ clock }) => {
        if (group.current) {
            group.current.position.x = -((clock.elapsedTime * speed) % TILE);
        }
    });

    return <group ref={group}>{children}</group>;
}

const TILES = [-1, 0, 1, 2].map((n) => n * TILE);

function Ridge({
    shape,
    color,
    snow = false,
    speed,
}: {
    shape: RidgeShape;
    color: string;
    snow?: boolean;
    speed: number;
}) {
    const geometry = useMemo(() => {
        const columns = 46;
        const g = new THREE.PlaneGeometry(TILE, shape.depth, columns, 9);
        g.rotateX(-Math.PI / 2);
        g.translate(0, 0, shape.z);

        const position = g.attributes.position;
        const colors: number[] = [];
        const base = new THREE.Color(color);
        const white = new THREE.Color('#ffffff');

        for (let i = 0; i < position.count; i++) {
            const row = Math.floor(i / (columns + 1));
            // The first and last columns share the same jitter, so tiles meet.
            const jitter = random(((i % (columns + 1)) % columns) + row * 97);
            const y =
                ridgeHeight(shape, position.getX(i), position.getZ(i)) *
                (0.82 + jitter * 0.36);
            position.setY(i, y - 0.05);

            const cap = snow
                ? THREE.MathUtils.smoothstep(y / shape.height, 0.62, 0.8)
                : 0;
            const c = base.clone().lerp(white, cap);
            colors.push(c.r, c.g, c.b);
        }

        g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

        return g;
    }, [shape, color, snow]);

    return (
        <Moving speed={speed}>
            {TILES.map((x) => (
                <mesh key={x} geometry={geometry} position-x={x}>
                    <meshStandardMaterial
                        vertexColors
                        flatShading
                        roughness={1}
                    />
                </mesh>
            ))}
        </Moving>
    );
}

const FOOTHILLS: RidgeShape = { z: -13, depth: 17, height: 2.1, seed: 1.7 };
const HILLS: RidgeShape = { z: -30, depth: 22, height: 6.5, seed: 4.2 };
const PEAKS: RidgeShape = { z: -50, depth: 26, height: 15, seed: 2.9 };

/** Pines and autumn chinar trees on the foothills. */
function Trees() {
    const trees = useMemo(
        () =>
            Array.from({ length: 64 }, (_, i) => {
                const x = (random(i) - 0.5) * TILE;
                const z = -5 - random(i + 100) * 7;

                return {
                    position: [x, ridgeHeight(FOOTHILLS, x, z) - 0.1, z] as [
                        number,
                        number,
                        number,
                    ],
                    size: 0.5 + random(i + 200) * 0.55,
                    chinar: random(i + 300) > 0.7,
                    color: random(i + 400) > 0.5 ? ORANGE : GOLD,
                };
            }),
        [],
    );

    return (
        <Moving>
            {TILES.slice(0, 3).map((offset) => (
                <group key={offset} position-x={offset}>
                    {trees.map((tree, i) => (
                        <group
                            key={i}
                            position={tree.position}
                            scale={tree.size}
                        >
                            <mesh position-y={tree.chinar ? 1.35 : 1.15}>
                                {tree.chinar ? (
                                    <icosahedronGeometry args={[0.72, 0]} />
                                ) : (
                                    <coneGeometry args={[0.55, 2.1, 6]} />
                                )}
                                <meshStandardMaterial
                                    color={tree.chinar ? tree.color : '#2b4f95'}
                                    flatShading
                                    roughness={1}
                                />
                            </mesh>
                            {tree.chinar && (
                                <mesh position-y={0.4}>
                                    <cylinderGeometry
                                        args={[0.08, 0.11, 0.9, 5]}
                                    />
                                    <meshStandardMaterial color="#5a4336" />
                                </mesh>
                            )}
                        </group>
                    ))}
                </group>
            ))}
        </Moving>
    );
}

function Road() {
    const marks = useMemo(
        () => Array.from({ length: 24 }, (_, i) => i * 3 - TILE / 2),
        [],
    );

    return (
        <>
            <mesh
                rotation-x={-Math.PI / 2}
                position={[0, -0.02, 15]}
                receiveShadow
            >
                <planeGeometry args={[220, 60]} />
                <meshStandardMaterial color="#b9cbe9" roughness={1} />
            </mesh>
            <mesh
                rotation-x={-Math.PI / 2}
                position={[0, 0, 0.3]}
                receiveShadow
            >
                <planeGeometry args={[220, 5.4]} />
                <meshStandardMaterial color="#3a4d7c" roughness={0.95} />
            </mesh>
            <Moving>
                {TILES.slice(0, 3).map((offset) => (
                    <group key={offset} position-x={offset}>
                        {marks.map((x, i) => (
                            <group key={x} position-x={x}>
                                <mesh
                                    rotation-x={-Math.PI / 2}
                                    position={[0, 0.012, 1.75]}
                                    receiveShadow
                                >
                                    <planeGeometry args={[1.5, 0.13]} />
                                    <meshStandardMaterial color="#ffffff" />
                                </mesh>
                                {/* Painted roadside blocks, as on the hill roads. */}
                                <mesh position={[0, 0.2, -2.75]} castShadow>
                                    <boxGeometry args={[1.5, 0.42, 0.28]} />
                                    <meshStandardMaterial
                                        color={i % 2 ? GOLD : '#ffffff'}
                                    />
                                </mesh>
                            </group>
                        ))}
                    </group>
                ))}
            </Moving>
        </>
    );
}

const streakShader = {
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
    fragmentShader: `
        uniform float uTime;
        uniform float uPhase;
        uniform vec3 uFrom;
        uniform vec3 uTo;
        varying vec2 vUv;
        void main() {
            float start = 0.12 + 0.1 * sin(uTime * 2.6 + uPhase);
            float along = clamp((vUv.x - start) / (1.0 - start), 0.0, 1.0);
            float bend = 0.5 + 0.22 * (1.0 - along) * (1.0 - along);
            float halfWidth = 0.26 * pow(along, 0.75);
            float edge = 1.0 - smoothstep(halfWidth - 0.03, halfWidth + 0.01, abs(vUv.y - bend));
            float alpha = edge * smoothstep(0.0, 0.12, along);
            gl_FragColor = vec4(mix(uTo, uFrom, along), alpha);
            #include <colorspace_fragment>
        }`,
};

/** The orange streaks behind the truck in the logo. */
function Streak({
    y,
    length,
    phase,
    from = ORANGE,
    to = GOLD,
}: {
    y: number;
    length: number;
    phase: number;
    from?: string;
    to?: string;
}) {
    const material = useRef<THREE.ShaderMaterial>(null);
    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uPhase: { value: phase },
            uFrom: { value: new THREE.Color(from) },
            uTo: { value: new THREE.Color(to) },
        }),
        [phase, from, to],
    );

    useFrame(({ clock }) => {
        if (material.current) {
            material.current.uniforms.uTime.value = clock.elapsedTime;
        }
    });

    return (
        <mesh position={[-3 - length / 2, y, 0.4]}>
            <planeGeometry args={[length, 0.8]} />
            <shaderMaterial
                ref={material}
                transparent
                depthWrite={false}
                side={THREE.DoubleSide}
                uniforms={uniforms}
                {...streakShader}
            />
        </mesh>
    );
}

/** The side of the truck: the rooster from the logo, and the name. */
function useLivery() {
    const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

    useEffect(() => {
        let cancelled = false;
        const image = new Image();
        image.src = '/images/logo-mark.png';

        void Promise.all([
            image.decode(),
            document.fonts.load("italic 800 120px 'Archivo Variable'"),
        ])
            .then(() => {
                const canvas = document.createElement('canvas');
                canvas.width = 1024;
                canvas.height = 512;
                const ctx = canvas.getContext('2d');

                if (cancelled || !ctx) {
                    return;
                }

                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, 1024, 512);
                // Only the rooster: the picture's rounded corners would show on the paint.
                ctx.drawImage(image, 20, 40, 230, 194, 24, 84, 396, 334);
                ctx.fontStretch = 'expanded';
                ctx.fillStyle = NAVY;
                ctx.font = "italic 800 146px 'Archivo Variable', sans-serif";
                ctx.fillText('Abbasi', 430, 268, 560);
                ctx.fillStyle = ORANGE;
                ctx.font = "italic 800 70px 'Archivo Variable', sans-serif";
                ctx.fillText('Poultry Services', 432, 354, 550);

                const map = new THREE.CanvasTexture(canvas);
                map.colorSpace = THREE.SRGBColorSpace;
                map.anisotropy = 8;
                setTexture(map);
            })
            .catch(() => {
                // The truck simply stays plain white.
            });

        return () => {
            cancelled = true;
        };
    }, []);

    return texture;
}

function Wheel({ x, z }: { x: number; z: number }) {
    const wheel = useRef<THREE.Group>(null);

    useFrame(({ clock }) => {
        if (wheel.current) {
            wheel.current.rotation.z = -(clock.elapsedTime * SPEED) / 0.5;
        }
    });

    return (
        <group position={[x, 0.5, z]}>
            <group ref={wheel}>
                <mesh rotation-x={Math.PI / 2} castShadow>
                    <cylinderGeometry args={[0.5, 0.5, 0.34, 32]} />
                    <meshStandardMaterial color="#0b1530" roughness={0.9} />
                </mesh>
                <mesh rotation-x={Math.PI / 2}>
                    <cylinderGeometry args={[0.31, 0.31, 0.37, 24]} />
                    <meshStandardMaterial color="#eef2f9" roughness={0.35} />
                </mesh>
                {[0, 1, 2, 3, 4].map((i) => {
                    const a = (i / 5) * Math.PI * 2;

                    return (
                        <mesh
                            key={i}
                            position={[
                                Math.cos(a) * 0.18,
                                Math.sin(a) * 0.18,
                                0,
                            ]}
                            rotation-x={Math.PI / 2}
                        >
                            <cylinderGeometry args={[0.06, 0.06, 0.39, 10]} />
                            <meshStandardMaterial color={NAVY} />
                        </mesh>
                    );
                })}
            </group>
        </group>
    );
}

function Truck() {
    const truck = useRef<THREE.Group>(null);
    const body = useRef<THREE.Group>(null);
    const livery = useLivery();

    const geometry = useMemo(() => {
        const cab = new THREE.Shape();
        cab.moveTo(0, 0.1);
        cab.lineTo(0.46, 0.1);
        cab.absarc(1.05, -0.1, 0.62, Math.PI - 0.33, 0.33, true);
        cab.lineTo(2.2, 0.1);
        cab.quadraticCurveTo(2.3, 0.5, 2.18, 0.92);
        cab.quadraticCurveTo(1.95, 1.08, 1.58, 1.15);
        cab.lineTo(0.98, 2.02);
        cab.quadraticCurveTo(0.88, 2.14, 0.7, 2.16);
        cab.lineTo(0, 2.16);
        cab.closePath();

        const cabBody = new THREE.ExtrudeGeometry(cab, {
            depth: 1.74,
            bevelSize: 0.06,
            bevelThickness: 0.06,
            bevelSegments: 4,
            curveSegments: 20,
        });
        cabBody.translate(0, 0, -0.87);

        const glass = new THREE.Shape();
        glass.moveTo(0.32, 1.2);
        glass.lineTo(1.4, 1.2);
        glass.lineTo(0.92, 1.9);
        glass.lineTo(0.32, 1.94);
        glass.closePath();

        return {
            cargo: new RoundedBoxGeometry(4.3, 2.4, 2.1, 4, 0.07),
            cab: cabBody,
            glass: new THREE.ShapeGeometry(glass),
        };
    }, []);

    useFrame(({ clock }) => {
        const t = clock.elapsedTime;

        if (body.current) {
            body.current.position.y =
                Math.sin(t * 9) * 0.012 + Math.sin(t * 2.3) * 0.02;
            body.current.rotation.z = Math.sin(t * 2.3 + 1) * 0.006;
        }

        if (truck.current) {
            // Drives in at the start, and drives away as the page scrolls.
            const arrive = (1 - Math.min(t / 1.8, 1)) ** 3 * -14;
            const leave = (window.scrollY / window.innerHeight) ** 2 * 16;
            truck.current.position.x = arrive + leave;
        }
    });

    return (
        <group ref={truck}>
            <Streak y={2.75} length={5.6} phase={0} />
            <Streak y={2.05} length={4.4} phase={1.4} from={GOLD} to={ORANGE} />
            <Streak y={1.35} length={5} phase={2.6} />

            <group ref={body}>
                <mesh
                    geometry={geometry.cargo}
                    position={[-0.75, 2.12, 0]}
                    castShadow
                >
                    <meshStandardMaterial color="#ffffff" roughness={0.4} />
                </mesh>
                <mesh position={[-0.75, 1.02, 0]}>
                    <boxGeometry args={[4.32, 0.14, 2.13]} />
                    <meshStandardMaterial color={ORANGE} roughness={0.5} />
                </mesh>
                {livery && (
                    <mesh position={[-0.75, 2.2, 1.056]}>
                        <planeGeometry args={[4.05, 2.02]} />
                        <meshStandardMaterial map={livery} roughness={0.4} />
                    </mesh>
                )}
                <mesh position={[0.1, 0.8, 0]} castShadow>
                    <boxGeometry args={[6, 0.32, 1.7]} />
                    <meshStandardMaterial color={NAVY} roughness={0.6} />
                </mesh>

                <group position={[1.5, 0.6, 0]}>
                    <mesh geometry={geometry.cab} castShadow>
                        <meshStandardMaterial
                            color="#ffffff"
                            roughness={0.32}
                        />
                    </mesh>
                    {/* Windscreen */}
                    <mesh position={[1.34, 1.62, 0]} rotation-z={0.604}>
                        <boxGeometry args={[0.03, 0.86, 1.56]} />
                        <meshStandardMaterial
                            color="#14264f"
                            roughness={0.12}
                        />
                    </mesh>
                    {[1, -1].map((side) => (
                        <group key={side}>
                            <mesh
                                geometry={geometry.glass}
                                position-z={side * 0.936}
                            >
                                <meshStandardMaterial
                                    color="#14264f"
                                    roughness={0.12}
                                    side={THREE.DoubleSide}
                                />
                            </mesh>
                            <mesh position={[0.55, 1.02, side * 0.94]}>
                                <boxGeometry args={[0.22, 0.05, 0.04]} />
                                <meshStandardMaterial color={NAVY} />
                            </mesh>
                            <mesh position={[1.5, 1.36, side * 1.08]}>
                                <boxGeometry args={[0.1, 0.32, 0.18]} />
                                <meshStandardMaterial color={NAVY} />
                            </mesh>
                            <mesh position={[2.2, 0.68, side * 0.68]}>
                                <boxGeometry args={[0.16, 0.2, 0.42]} />
                                <meshStandardMaterial
                                    color="#fff6dc"
                                    emissive={GOLD}
                                    emissiveIntensity={0.5}
                                />
                            </mesh>
                        </group>
                    ))}
                    <mesh position={[2.24, 0.6, 0]}>
                        <boxGeometry args={[0.12, 0.26, 0.86]} />
                        <meshStandardMaterial color={NAVY} />
                    </mesh>
                    <mesh position={[2.2, 0.2, 0]}>
                        <boxGeometry args={[0.28, 0.24, 1.92]} />
                        <meshStandardMaterial color={NAVY} roughness={0.6} />
                    </mesh>
                </group>
            </group>

            {[-2.05, 2.55].flatMap((x) =>
                [0.86, -0.86].map((z) => (
                    <Wheel key={`${x}${z}`} x={x} z={z} />
                )),
            )}
        </group>
    );
}

/** Keeps the truck to the right of the words, or below them on a phone, and follows the pointer a little. */
function Camera() {
    const target = useMemo(() => new THREE.Vector3(), []);
    const size = useThree((state) => state.size);

    useFrame(({ camera, pointer }) => {
        const shape = size.width / size.height;
        const tall = shape < 1;
        const wide = Math.min(shape, 2.4);
        // On a phone, stand back far enough for the whole truck to fit the width.
        const distance = tall ? 15.4 / shape : 26 - wide * 5;

        target.set(
            tall ? 0.3 : -wide * 1.75,
            tall ? distance * 0.222 : 3.55,
            0,
        );
        camera.position.set(
            target.x + 3.6 + pointer.x * 0.5,
            2.7 - pointer.y * 0.25,
            distance,
        );
        camera.lookAt(target);
    });

    return null;
}

export default function HeroScene() {
    return (
        <Scene className="absolute inset-0" camera={{ fov: 32, far: 120 }}>
            <fog attach="fog" args={[HAZE, 30, 96]} />
            <hemisphereLight args={['#ffffff', '#b4c6ea', 2.2]} />
            <directionalLight
                position={[7, 11, 9]}
                intensity={2.3}
                color="#fff0d8"
                castShadow
                shadow-mapSize={[1024, 1024]}
                shadow-camera-left={-9}
                shadow-camera-right={9}
                shadow-camera-top={7}
                shadow-camera-bottom={-4}
                shadow-bias={-0.0006}
            />
            <Camera />
            <Ridge shape={PEAKS} color="#8ea9db" snow speed={0.5} />
            <Ridge shape={HILLS} color="#7494d0" speed={1.5} />
            <Ridge shape={FOOTHILLS} color="#9db5df" speed={SPEED} />
            <Trees />
            <Road />
            <Truck />
        </Scene>
    );
}
