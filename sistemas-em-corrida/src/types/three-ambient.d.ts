declare module "three" {
  export class AnimationMixer {
    constructor(root: any);
    clipAction(clip: any): any;
    update(dt: number): void;
  }
  export class AnimationAction {}
  export class Mesh {
    isMesh: boolean;
    frustumCulled: boolean;
    material: any;
    position: any;
    constructor(g?: any, m?: any);
  }
  export class MeshStandardMaterial {
    emissiveIntensity: number;
  }
  export class Box3 {
    expandByObject(o: any): void;
    getSize(v: any): any;
    getCenter(v: any): any;
    min: any;
  }
  export class Vector3 {
    constructor();
  }
  export class WebGLRenderer {
    constructor(o?: any);
    setClearColor(...a: any[]): void;
    outputColorSpace: any;
    toneMapping: any;
    toneMappingExposure: number;
    setPixelRatio(n: number): void;
    setSize(w: number, h: number, u?: boolean): void;
    render(s: any, c: any): void;
    dispose(): void;
  }
  export const SRGBColorSpace: any;
  export const ACESFilmicToneMapping: any;
  export class Scene {
    add(o: any): void;
  }
  export class PerspectiveCamera {
    constructor(a: number, b: number, c: number, d: number);
    position: any;
    lookAt(...n: number[]): void;
    fov: number;
    aspect: number;
    updateProjectionMatrix(): void;
  }
  export class AmbientLight {
    constructor(c: number, i?: number);
  }
  export class DirectionalLight {
    constructor(c: number, i?: number);
    position: any;
  }
  export class BoxGeometry {
    constructor(x: number, y: number, z: number);
  }
  export class MeshBasicMaterial {
    constructor(o?: any);
  }
  export class Group {
    add(o: any): void;
    children: any[];
  }
}
declare module "three/addons/loaders/DRACOLoader.js" {
  export class DRACOLoader {
    setDecoderPath(path: string): void;
    dispose(): void;
  }
}
declare module "three/addons/loaders/GLTFLoader.js" {
  export class GLTFLoader {
    setDRACOLoader(loader: any): void;
    load(url: string, onLoad: (gltf: any) => void, onProgress?: (event: ProgressEvent) => void, onError?: (error: unknown) => void): void;
  }
}
