import { el } from './dom.js';
export class ProductModelComponent {
    constructor(parent) { this.parent = parent; this.disposed = false; }
    dispose() { this.disposed = true; this.cleanup?.(); }
    async render() {
        const panel = el('section', undefined, 'model-panel');
        const viewport = el('div', undefined, 'model-viewport');
        const status = el('p', 'Загрузка 3D-модели…', 'status'); status.setAttribute('role','status');
        const actions = el('div', undefined, 'model-actions');
        panel.append(el('p', 'TSUM · 3D SHOWROOM', 'hw-kicker'), el('h2', 'My Sicily — 3D-модель'), el('p', 'Учебная модель сумки My Sicily по фотографии, общая для всех товаров. Вращайте мышью или пальцем, масштабируйте колесом.'), viewport, actions, status);
        this.parent.append(panel);
        let renderer, controls, scene, observer, camera, frame;
        const release = () => {
            cancelAnimationFrame(frame); observer?.disconnect(); controls?.dispose();
            scene?.traverse(object => { if (object.isMesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach(material => material.dispose()); } });
            renderer?.dispose(); renderer?.domElement.remove();
        };
        this.cleanup = release;
        try {
            const [THREE, { GLTFLoader }, { OrbitControls }] = await Promise.all([
                import('three'), import('three/examples/jsm/loaders/GLTFLoader.js'), import('three/examples/jsm/controls/OrbitControls.js')
            ]);
            if (this.disposed || !panel.isConnected) return;
            scene = new THREE.Scene(); scene.background = new THREE.Color(0xf6f5f3);
            camera = new THREE.PerspectiveCamera(38, 1, 0.01, 100);
            renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); viewport.append(renderer.domElement);
            scene.add(new THREE.HemisphereLight(0xffffff, 0x9a8271, 2.3));
            const key = new THREE.DirectionalLight(0xffffff, 3); key.position.set(3,5,4); scene.add(key);
            const fill = new THREE.DirectionalLight(0xffffff, 1.5); fill.position.set(-4,2,-3); scene.add(fill);
            controls = new OrbitControls(camera, renderer.domElement); controls.enableDamping = true; controls.enablePan = false;
            const gltf = await new GLTFLoader().loadAsync(new URL('../models/tsum-bag.glb', import.meta.url).href);
            if (this.disposed || !panel.isConnected) { gltf.scene.traverse(o => {if(o.isMesh){o.geometry.dispose();o.material.dispose();}}); release(); return; }
            const model = gltf.scene; const box = new THREE.Box3().setFromObject(model); const center = box.getCenter(new THREE.Vector3()); const size = box.getSize(new THREE.Vector3());
            model.position.sub(center); scene.add(model); const distance = Math.max(size.x,size.y,size.z) * 2.15;
            controls.minDistance = distance * .5; controls.maxDistance = distance * 3;
            const view = (x,y,z) => { camera.position.set(x,y,z).normalize().multiplyScalar(distance); controls.target.set(0,0,0); controls.update(); };
            view(0.65,0.3,1);
            const resize = () => { const width = Math.max(1,viewport.clientWidth); const height = Math.max(1,viewport.clientHeight); camera.aspect = width/height; camera.updateProjectionMatrix(); renderer.setSize(width,height); };
            observer = new ResizeObserver(resize); observer.observe(viewport); resize();
            for (const [label,handler] of [['Спереди',()=>view(0,0,1)],['Сзади',()=>view(0,0,-1)],['Сбоку',()=>view(1,0,0)],['Сброс',()=>view(.65,.3,1)],['+',()=>{camera.position.multiplyScalar(.85);controls.update();}],['−',()=>{camera.position.multiplyScalar(1.18);controls.update();}]]) {
                const button = el('button',label,'secondary'); button.addEventListener('click',handler); actions.append(button);
            }
            const draw = () => { if (this.disposed || !panel.isConnected) { this.dispose(); return; } controls.update(); renderer.render(scene,camera); frame = requestAnimationFrame(draw); }; draw(); status.textContent = 'Модель GLB загружена.';
        } catch (error) { release(); if (!this.disposed && panel.isConnected) status.textContent = '3D недоступно: проверьте npm install и поддержку WebGL. ' + error.message; }
    }
}
