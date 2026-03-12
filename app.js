/**
 * 星耀无人机表演模拟器 - 核心应用
 */

const AppState = {
    droneCount: 500,
    currentScene: 0,
    scenes: Array(10).fill(null).map(() => ({
        pattern: null,
        primaryColor: '#00ffff',
        secondaryColor: '#ff00ff',
        blinkMode: 'solid',
        effectSpeed: 5,
        drones: []
    })),
    isPlaying: false,
    playbackSpeed: 1,
    currentView: 'overview',
    musicEnabled: true,
    currentTool: 'brush',
    brushSize: 3
};

let droneScene, droneCamera, droneRenderer, drones = [], animationId, clock;
let canvas, ctx, isDrawing = false;

// 图案生成函数
function generateTextPattern(text, count) {
    const drones = [];
    const cvs = document.createElement('canvas');
    const c = cvs.getContext('2d');
    cvs.width = 200; cvs.height = 100;
    c.fillStyle = 'black'; c.fillRect(0, 0, 200, 100);
    c.fillStyle = 'white'; c.font = 'bold 40px Arial';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(text, 100, 50);
    
    const imgData = c.getImageData(0, 0, 200, 100);
    const points = [];
    for (let y = 0; y < 100; y += 2) {
        for (let x = 0; x < 200; x += 2) {
            if (imgData.data[(y * 200 + x) * 4] > 128) {
                points.push({ x: (x - 100) / 10, y: (50 - y) / 10 });
            }
        }
    }
    
    const step = Math.max(1, Math.floor(points.length / count));
    for (let i = 0; i < Math.min(count, points.length); i += step) {
        drones.push({ x: points[i].x, y: points[i].y, z: 0 });
    }
    while (drones.length < count) {
        const base = drones[drones.length % points.length];
        drones.push({ x: base.x + (Math.random() - 0.5) * 0.5, y: base.y + (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 2 });
    }
    return drones.slice(0, count);
}

function generateChinesePattern(char, count) {
    const drones = [];
    const cvs = document.createElement('canvas');
    const c = cvs.getContext('2d');
    cvs.width = 100; cvs.height = 100;
    c.fillStyle = 'black'; c.fillRect(0, 0, 100, 100);
    c.fillStyle = 'white'; c.font = 'bold 60px "Microsoft YaHei", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(char, 50, 50);
    
    const imgData = c.getImageData(0, 0, 100, 100);
    const points = [];
    for (let y = 0; y < 100; y += 2) {
        for (let x = 0; x < 100; x += 2) {
            if (imgData.data[(y * 100 + x) * 4] > 128) {
                points.push({ x: (x - 50) / 8, y: (50 - y) / 8 });
            }
        }
    }
    
    const step = Math.max(1, Math.floor(points.length / count));
    for (let i = 0; i < Math.min(count, points.length); i += step) {
        drones.push({ x: points[i].x, y: points[i].y, z: 0 });
    }
    while (drones.length < count) {
        const base = drones[drones.length % points.length];
        drones.push({ x: base.x + (Math.random() - 0.5) * 0.5, y: base.y + (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 2 });
    }
    return drones.slice(0, count);
}

function generateHeartShape(count) {
    const drones = [];
    for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
        drones.push({ x: x / 3, y: y / 3, z: (Math.random() - 0.5) * 2 });
    }
    return drones;
}

function generateStarShape(count) {
    const drones = [];
    for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const radius = i % 2 === 0 ? 8 : 3;
        drones.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle), z: (Math.random() - 0.5) * 2 });
    }
    return drones;
}

function generateCircleShape(count) {
    const drones = [];
    for (let i = 0; i < count; i++) {
        const ring = Math.floor(Math.sqrt(i));
        const angle = (i / Math.max(1, ring * 8)) * Math.PI * 2;
        const radius = ring + 1;
        drones.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle), z: (Math.random() - 0.5) * 2 });
    }
    return drones;
}

function generateSpiralShape(count) {
    const drones = [];
    for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 6;
        const r = (i / count) * 10;
        drones.push({ x: r * Math.cos(t), y: r * Math.sin(t), z: (i / count) * 5 });
    }
    return drones;
}

function generateGridShape(count) {
    const drones = [];
    const side = Math.ceil(Math.sqrt(count));
    for (let i = 0; i < count; i++) {
        const row = Math.floor(i / side), col = i % side;
        drones.push({ x: (col - side / 2) * 1.5, y: (row - side / 2) * 1.5, z: 0 });
    }
    return drones;
}

function generateWaveShape(count) {
    const drones = [];
    const rows = Math.ceil(Math.sqrt(count));
    const cols = Math.ceil(count / rows);
    for (let i = 0; i < count; i++) {
        const row = Math.floor(i / cols), col = i % cols;
        drones.push({ x: (col - cols / 2) * 1.5, y: (row - rows / 2) * 1.5, z: Math.sin(col * 0.5) * 3 + Math.cos(row * 0.5) * 2 });
    }
    return drones;
}

function generateFireworkPattern(count) {
    const drones = [];
    const bursts = 5, perBurst = Math.floor(count / bursts);
    for (let b = 0; b < bursts; b++) {
        const cx = (Math.random() - 0.5) * 20, cy = (Math.random() - 0.5) * 15, cz = Math.random() * 10;
        for (let i = 0; i < perBurst; i++) {
            const angle = Math.random() * Math.PI * 2, elevation = Math.random() * Math.PI, radius = Math.random() * 5;
            drones.push({ x: cx + radius * Math.sin(elevation) * Math.cos(angle), y: cy + radius * Math.sin(elevation) * Math.sin(angle), z: cz + radius * Math.cos(elevation) });
        }
    }
    return drones;
}

function generateLanternPattern(count) {
    const drones = [];
    const layers = 10;
    for (let i = 0; i < count; i++) {
        const layer = Math.floor((i / count) * layers);
        const t = (i % Math.ceil(count / layers)) / Math.ceil(count / layers) * Math.PI * 2;
        const radius = 3 + layer * 0.5;
        drones.push({ x: radius * Math.cos(t), y: layer - layers / 2, z: radius * Math.sin(t) });
    }
    return drones;
}

function generateMoonPattern(count) {
    const drones = [];
    for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 1.5 + Math.PI * 0.25;
        drones.push({ x: 8 * Math.cos(angle), y: 8 * Math.sin(angle), z: (Math.random() - 0.5) * 2 });
    }
    return drones;
}

function generateTreePattern(count) {
    const drones = [];
    const trunkCount = Math.floor(count * 0.2);
    for (let i = 0; i < trunkCount; i++) {
        drones.push({ x: (Math.random() - 0.5) * 1, y: -5 + (i / trunkCount) * 5, z: (Math.random() - 0.5) * 1 });
    }
    for (let i = 0; i < count - trunkCount; i++) {
        const angle = Math.random() * Math.PI * 2, r = Math.random() * 5;
        drones.push({ x: r * Math.cos(angle), y: Math.random() * 6, z: r * Math.sin(angle) });
    }
    return drones;
}

// Three.js
function initThreeJS() {
    const container = document.getElementById('three-canvas');
    droneScene = new THREE.Scene();
    droneScene.fog = new THREE.FogExp2(0x0a0a1a, 0.02);
    
    droneCamera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    droneCamera.position.set(0, 0, 30);
    
    droneRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    droneRenderer.setSize(container.clientWidth, container.clientHeight);
    droneRenderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(droneRenderer.domElement);
    
    droneScene.add(new THREE.AmbientLight(0x404040, 0.5));
    const grid = new THREE.GridHelper(100, 50, 0x2a2a5a, 0x1a1a3e);
    grid.position.y = -15;
    droneScene.add(grid);
    
    clock = new THREE.Clock();
    window.addEventListener('resize', onWindowResize);
    animate();
}

function createDrones(count, positions) {
    drones.forEach(d => droneScene.remove(d));
    drones = [];
    const geometry = new THREE.SphereGeometry(0.15, 8, 8);
    
    for (let i = 0; i < count; i++) {
        const material = new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.9 });
        const drone = new THREE.Mesh(geometry, material);
        const pos = positions[i] || { x: 0, y: 0, z: 0 };
        drone.position.set(pos.x, pos.y, pos.z);
        
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.2 }));
        drone.add(glow);
        droneScene.add(drone);
        drones.push(drone);
    }
}

function updateDroneColors(c1, c2, mode, speed, time) {
    const color1 = new THREE.Color(c1), color2 = new THREE.Color(c2);
    drones.forEach((drone, i) => {
        let finalColor = color1.clone();
        switch (mode) {
            case 'breathe':
                const breathe = (Math.sin(time * speed + i * 0.1) + 1) / 2;
                finalColor.lerp(color2, breathe * 0.5);
                drone.material.opacity = 0.5 + breathe * 0.5;
                break;
            case 'blink':
                finalColor.lerp(color2, Math.sin(time * speed * 3 + i * 0.05) > 0 ? 1 : 0.3);
                break;
            case 'gradient':
                finalColor.lerp(color2, (i / drones.length + time * speed * 0.1) % 1);
                break;
            case 'rainbow':
                finalColor.setHSL((i / drones.length + time * speed * 0.05) % 1, 1, 0.5);
                break;
            case 'wave':
                finalColor.lerp(color2, (Math.sin(i * 0.1 + time * speed) + 1) / 2);
                break;
        }
        drone.material.color = finalColor;
        drone.children[0].material.color = finalColor;
    });
}

function animateDronesTransition(targetPositions, duration = 2000) {
    const startPositions = drones.map(d => ({ x: d.position.x, y: d.position.y, z: d.position.z }));
    const startTime = Date.now();
    
    function anim() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        
        drones.forEach((drone, i) => {
            const target = targetPositions[i] || targetPositions[i % targetPositions.length];
            const start = startPositions[i];
            drone.position.x = start.x + (target.x - start.x) * ease;
            drone.position.y = start.y + (target.y - start.y) * ease;
            drone.position.z = start.z + (target.z - start.z) * ease;
        });
        
        if (progress < 1) requestAnimationFrame(anim);
    }
    anim();
}

function setCameraView(viewType) {
    const startPos = droneCamera.position.clone();
    let targetPos;
    switch (viewType) {
        case 'overview': targetPos = new THREE.Vector3(0, 20, 30); break;
        case 'follow': targetPos = new THREE.Vector3(0, 5, 20); break;
        case 'ground': targetPos = new THREE.Vector3(0, -10, 25); break;
        case 'drone': targetPos = new THREE.Vector3(0, 0, 5); break;
        default: targetPos = new THREE.Vector3(0, 0, 30);
    }
    
    const startTime = Date.now();
    function anim() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / 1000, 1);
        droneCamera.position.lerpVectors(startPos, targetPos, 1 - Math.pow(1 - progress, 3));
        droneCamera.lookAt(0, 0, 0);
        if (progress < 1) requestAnimationFrame(anim);
    }
    anim();
}

function onWindowResize() {
    const container = document.getElementById('three-canvas');
    droneCamera.aspect = container.clientWidth / container.clientHeight;
    droneCamera.updateProjectionMatrix();
    droneRenderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    animationId = requestAnimationFrame(animate);
    const time = clock.getElapsedTime();
    const scene = AppState.scenes[AppState.currentScene];
    if (scene && drones.length > 0) {
        updateDroneColors(scene.primaryColor, scene.secondaryColor, scene.blinkMode, scene.effectSpeed / 5, time);
    }
    if (AppState.isPlaying && AppState.currentView === 'overview') {
        droneCamera.position.x = Math.sin(time * 0.2) * 30;
        droneCamera.position.z = Math.cos(time * 0.2) * 30;
        droneCamera.lookAt(0, 0, 0);
    }
    droneRenderer.render(droneScene, droneCamera);
}

// UI
function initApp() {
    canvas = document.getElementById('pattern-canvas');
    ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a0a15';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    bindEvents();
}

function bindEvents() {
    document.getElementById('start-btn').addEventListener('click', () => {
        document.getElementById('splash-screen').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        initThreeJS();
        showToast('欢迎来到星耀无人机表演模拟器！', 'success');
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
            e.target.classList.add('active');
            document.getElementById(e.target.dataset.tab + '-panel').classList.add('active');
        });
    });

    const slider = document.getElementById('drone-count');
    const display = document.getElementById('drone-count-display');
    slider.addEventListener('input', (e) => {
        AppState.droneCount = parseInt(e.target.value);
        display.textContent = AppState.droneCount;
    });

    document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const count = parseInt(e.target.dataset.count);
            AppState.droneCount = count;
            slider.value = count;
            display.textContent = count;
        });
    });

    document.querySelectorAll('.scene-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            switchScene(parseInt(e.target.dataset.scene));
        });
    });

    document.querySelectorAll('.pattern-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            applyPattern(e.target.dataset.pattern, e.target.dataset.value);
        });
    });

    document.getElementById('primary-color').addEventListener('change', (e) => {
        AppState.scenes[AppState.currentScene].primaryColor = e.target.value;
    });
    document.getElementById('secondary-color').addEventListener('change', (e) => {
        AppState.scenes[AppState.currentScene].secondaryColor = e.target.value;
    });
    document.getElementById('blink-mode').addEventListener('change', (e) => {
        AppState.scenes[AppState.currentScene].blinkMode = e.target.value;
    });
    document.getElementById('effect-speed').addEventListener('input', (e) => {
        AppState.scenes[AppState.currentScene].effectSpeed = parseInt(e.target.value);
    });

    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            AppState.currentTool = e.target.dataset.tool;
        });
    });

    document.getElementById('brush-size').addEventListener('input', (e) => {
        AppState.brushSize = parseInt(e.target.value);
    });

    canvas.addEventListener('mousedown', (e) => {
        isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    });
    canvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        const rect = canvas.getBoundingClientRect();
        ctx.lineWidth = AppState.brushSize;
        ctx.lineCap = 'round';
        if (AppState.currentTool === 'brush') {
            ctx.strokeStyle = '#ffffff';
            ctx.globalCompositeOperation = 'source-over';
        } else {
            ctx.globalCompositeOperation = 'destination-out';
        }
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
    });
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('mouseout', () => isDrawing = false);

    document.getElementById('clear-canvas').addEventListener('click', () => {
        ctx.fillStyle = '#0a0a15';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    });

    document.getElementById('apply-pattern').addEventListener('click', applyCanvasPattern);
    document.getElementById('play-btn').addEventListener('click', playShow);
    document.getElementById('pause-btn').addEventListener('click', pauseShow);
    document.getElementById('stop-btn').addEventListener('click', stopShow);

    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            AppState.currentView = e.target.dataset.view;
            setCameraView(AppState.currentView);
        });
    });

    document.getElementById('playback-speed').addEventListener('input', (e) => {
        AppState.playbackSpeed = parseFloat(e.target.value);
        document.getElementById('speed-display').textContent = AppState.playbackSpeed + 'x';
    });

    document.getElementById('music-toggle').addEventListener('click', (e) => {
        AppState.musicEnabled = !AppState.musicEnabled;
        e.target.textContent = AppState.musicEnabled ? '🎵' : '🔇';
        showToast(AppState.musicEnabled ? '音乐已开启' : '音乐已关闭');
    });

    document.getElementById('contact-btn').addEventListener('click', () => {
        document.getElementById('contact-modal').classList.remove('hidden');
    });
    document.querySelector('.close-btn').addEventListener('click', () => {
        document.getElementById('contact-modal').classList.add('hidden');
    });
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('预约信息已提交！我们将尽快与您联系。', 'success');
        document.getElementById('contact-modal').classList.add('hidden');
        e.target.reset();
    });

    document.getElementById('import-image').addEventListener('click', () => {
        document.getElementById('file-input').click();
    });
    document.getElementById('import-3d').addEventListener('click', () => {
        showToast('3D模型导入功能开发中...', 'info');
    });
    document.getElementById('file-input').addEventListener('change', (e) => {
        if (!e.target.files[0]) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            const img = new Image();
            img.onload = () => {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                showToast('图片已导入', 'success');
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(e.target.files[0]);
    });
}

function switchScene(index) {
    AppState.currentScene = index;
    document.querySelectorAll('.scene-tab').forEach((tab, i) => {
        tab.classList.toggle('active', i === index);
    });
    document.querySelector('.scene-counter').textContent = `${index + 1}/10`;
    const scene = AppState.scenes[index];
    document.getElementById('primary-color').value = scene.primaryColor;
    document.getElementById('secondary-color').value = scene.secondaryColor;
    document.getElementById('blink-mode').value = scene.blinkMode;
    document.getElementById('effect-speed').value = scene.effectSpeed;
}

function applyPattern(type, value) {
    let generator;
    switch (type) {
        case 'text':
            if (['LOVE', '2026'].includes(value)) generator = () => generateTextPattern(value, AppState.droneCount);
            else if (['福', '喜', '龙'].includes(value)) generator = () => generateChinesePattern(value, AppState.droneCount);
            else if (value === '心') generator = () => generateHeartShape(AppState.droneCount);
            break;
        case 'shape':
            const shapes = { heart: generateHeartShape, star: generateStarShape, circle: generateCircleShape, spiral: generateSpiralShape, grid: generateGridShape, wave: generateWaveShape };
            if (shapes[value]) generator = () => shapes[value](AppState.droneCount);
            break;
        case 'festival':
            const festivals = { firework: generateFireworkPattern, lantern: generateLanternPattern, moon: generateMoonPattern, tree: generateTreePattern };
            if (festivals[value]) generator = () => festivals[value](AppState.droneCount);
            break;
    }
    
    if (generator) {
        const drones = generator();
        AppState.scenes[AppState.currentScene].drones = drones;
        AppState.scenes[AppState.currentScene].pattern = { type, value };
        createDrones(AppState.droneCount, drones);
        showToast(`已应用${value}图案`, 'success');
    }
}

function applyCanvasPattern() {
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const points = [];
    for (let y = 0; y < canvas.height; y += 4) {
        for (let x = 0; x < canvas.width; x += 4) {
            const i = (y * canvas.width + x) * 4;
            if ((imgData.data[i] + imgData.data[i+1] + imgData.data[i+2]) / 3 > 100) {
                points.push({ x: (x - canvas.width / 2) / 20, y: (canvas.height / 2 - y) / 20, z: 0 });
            }
        }
    }
    
    const drones = [];
    const step = Math.max(1, Math.floor(points.length / AppState.droneCount));
    for (let i = 0; i < Math.min(AppState.droneCount, points.length); i += step) {
        drones.push(points[i]);
    }
    while (drones.length < AppState.droneCount) {
        const base = drones[drones.length % points.length];
        drones.push({ x: base.x + (Math.random() - 0.5) * 0.5, y: base.y + (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 2 });
    }
    
    AppState.scenes[AppState.currentScene].drones = drones.slice(0, AppState.droneCount);
    createDrones(AppState.droneCount, drones.slice(0, AppState.droneCount));
    showToast('自定义图案已应用', 'success');
}

let playTimeout;
function playShow() {
    if (AppState.isPlaying) return;
    AppState.isPlaying = true;
    document.getElementById('play-btn').textContent = '⏸️ 暂停';
    
    let currentScene = 0;
    function next() {
        if (!AppState.isPlaying || currentScene >= 10) {
            stopShow();
            return;
        }
        switchScene(currentScene);
        const scene = AppState.scenes[currentScene];
        if (scene.drones.length > 0) {
            animateDronesTransition(scene.drones, 3000 / AppState.playbackSpeed);
        }
        currentScene++;
        playTimeout = setTimeout(next, 5000 / AppState.playbackSpeed);
    }
    next();
}

function pauseShow() {
    AppState.isPlaying = false;
    clearTimeout(playTimeout);
    document.getElementById('play-btn').textContent = '▶️ 播放';
}

function stopShow() {
    AppState.isPlaying = false;
    clearTimeout(playTimeout);
    document.getElementById('play-btn').textContent = '▶️ 播放';
    switchScene(0);
}

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = 'toast ' + type;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

// 启动
document.addEventListener('DOMContentLoaded', initApp);
