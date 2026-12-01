import { Engine } from "./Engine";

type animationId =
    'freddy-menu'
    | 'static-full'
    | 'fan'
    | 'lDoor'
    | 'rDoor'
    | 'lLight'
    | 'rLight';
interface animationConfig {
    path: string,
    frameCount: number,
    loop: boolean
    isPlaying?: boolean,
    reverse?: boolean,
}

export class Animator {
    private deltaTime = 0.16;
    private readonly MOUSE_LOOK_OFFSET = 0.40;
    private readonly MOUSE_LOOK_SPEED = 25;
    private currentFps = 0;

    private officeCameraPos: number = 0;

    private engine: Engine;
    private loopId: number = 0;

    private timestamp: number = 0;
    private lastUpdateTime: number = 0;

    private readonly ANIMATIONS: Record<animationId, animationConfig> = {
        'freddy-menu': {
            path: '/programs/fnaf/staticAndMenu/menu/',
            frameCount: 4,
            loop: true
        },
        'static-full': {
            path: '/programs/fnaf/staticAndMenu/fullStatic/',
            frameCount: 8,
            loop: true
        },
        'fan': {
            path: '/programs/fnaf/office/fan/',
            frameCount: 3,
            loop: true
        },
        'lDoor': {
            path: '/programs/fnaf/office/doorsAndLights/lDoor',
            frameCount: 14,
            loop: false,
            isPlaying: false,
            reverse: false,
        },
        'rDoor': {
            path: '/programs/fnaf/office/doorsAndLights/rDoor',
            frameCount: 14,
            loop: false,
            isPlaying: false,
            reverse: false,
        },
        'lLight': {
            path: '/programs/fnaf/office/officeInside/58.png',
            frameCount: 14,
            loop: false
        },
        'rLight': {
            path: '/programs/fnaf/office/officeInside/127.png',
            frameCount: 14,
            loop: false
        },
    };

    private animStates: Record<animationId, { currentFrame: number; lastUpdateTime: number }> = {
        'freddy-menu': { currentFrame: 0, lastUpdateTime: 0 },
        'static-full': { currentFrame: 0, lastUpdateTime: 0 },
        'fan': { currentFrame: 0, lastUpdateTime: 0 },
        'lDoor': { currentFrame: 0, lastUpdateTime: 0 },
        'rDoor': { currentFrame: 0, lastUpdateTime: 0 },
        'lLight': { currentFrame: 0, lastUpdateTime: 0 },
        'rLight': { currentFrame: 0, lastUpdateTime: 0 },
    };

    constructor(engine: Engine) {
        this.engine = engine;
        this.loopId = requestAnimationFrame(this.loop);
    }

    public getCurrentFps() { return Math.round(this.currentFps); }

    private loop = (timestamp: number) => {
        if (this.lastUpdateTime === 0) this.lastUpdateTime = timestamp;
        this.deltaTime = (timestamp - this.lastUpdateTime) / 1000;
        this.lastUpdateTime = this.timestamp;

        this.timestamp = timestamp;

        this.currentFps = 1 / this.deltaTime;

        this.mousePan();
        this.animateMenu();
        this.animateFan();

        this.animateDoors();
        this.animateLights();

        this.loopId = requestAnimationFrame(this.loop);
    }

    private mousePan() {
        if (this.engine.mouseX < this.MOUSE_LOOK_OFFSET) {
            const panSpeedMultiplier = (this.MOUSE_LOOK_OFFSET - this.engine.mouseX) / this.MOUSE_LOOK_OFFSET;

            this.officeCameraPos += this.MOUSE_LOOK_SPEED * panSpeedMultiplier * this.deltaTime;

        } else if (this.engine.mouseX > 1 - this.MOUSE_LOOK_OFFSET) {
            const rightBoundary = 1 - this.MOUSE_LOOK_OFFSET;
            const panSpeedMultiplier = (this.engine.mouseX - rightBoundary) / this.MOUSE_LOOK_OFFSET;

            this.officeCameraPos -= this.MOUSE_LOOK_SPEED * panSpeedMultiplier * this.deltaTime;
        }

        this.officeCameraPos = Math.max(-25, Math.min(this.officeCameraPos, 0));
        this.moveOffice();
    }

    private moveOffice() {
        const officeSpace = this.engine.sceneManager.officeElements['officeSpace'];
        if (!officeSpace) return;

        officeSpace.style.transform = `translateX(${this.officeCameraPos}%)`;
    }

    public isAnimationPlaying(animId: animationId) { return this.ANIMATIONS[animId].isPlaying; }

    private animate(
        animId: animationId,
        img: HTMLImageElement,
        fps: number
    ) {
        const state = this.animStates[animId];
        const config = this.ANIMATIONS[animId];
        const msPerFrame = 1000 / fps;

        if (this.timestamp - state.lastUpdateTime > msPerFrame) {
            if (config.loop) {
                state.currentFrame = (state.currentFrame + 1) % config.frameCount;
                img.src = `${config.path}/${state.currentFrame}.png`;
            } else {
                if (state.currentFrame + 1 < config.frameCount) {
                    state.currentFrame++;
                    img.src = `${config.path}/${state.currentFrame}.png`;
                }
            }

            state.lastUpdateTime = this.timestamp;
        }
    }

    private animateJitter(
        animId: animationId,
        img: HTMLImageElement,
        fps: number,
        rareFrame: number,
    ) {
        const state = this.animStates[animId];
        const config = this.ANIMATIONS[animId];
        const msPerFrame = 1000 / fps;

        if (this.timestamp - state.lastUpdateTime > msPerFrame) {
            const rng = Math.random();

            if (rng <= 0.33) {
                state.currentFrame = 0;
            } else if (rng > 0.33 && rng <= 0.95) {
                return;
            } else if (rng > 0.95 && rng <= 0.99) {
                do {
                    state.currentFrame = Math.floor(Math.random() * config.frameCount);
                } while (state.currentFrame === rareFrame || state.currentFrame === 0);
            } else {
                state.currentFrame = rareFrame;
            }

            state.lastUpdateTime = this.timestamp;
            img.src = `${config.path}/${state.currentFrame}.png`;
        }
    }

    private animateOnce(
        animId: animationId,
        img: HTMLImageElement,
        fps: number
    ) {
        const state = this.animStates[animId];
        const config = this.ANIMATIONS[animId];
        const msPerFrame = 1000 / fps;

        if (!config.reverse) {
            if (state.currentFrame === config.frameCount - 1) config.isPlaying = false;
        } else {
            if (state.currentFrame === 0) config.isPlaying = false;
        }

        console.log(`IsLDoor Playing: ${config.isPlaying}`);

        if (!config.isPlaying) return;

        if (this.timestamp - state.lastUpdateTime > msPerFrame) {
            if (config.loop) {
                const newFrame = config.reverse ? state.currentFrame - 1 : state.currentFrame + 1;
                console.log(newFrame);
                state.currentFrame = (newFrame) % config.frameCount;
                img.src = `${config.path}/${state.currentFrame}.png`;
            } else {
                if (!config.reverse) {
                    if (state.currentFrame + 1 < config.frameCount) {
                        state.currentFrame++;
                        img.src = `${config.path}/${state.currentFrame}.png`;
                    }
                } else {
                    if (state.currentFrame - 1 >= 0) {
                        state.currentFrame--;
                        img.src = `${config.path}/${state.currentFrame}.png`;
                    }
                }
            }

            state.lastUpdateTime = this.timestamp;
        }
    }


    private animateMenu() {
        if (this.engine.sceneManager.getSceneName() !== 'menu') return;

        const freddy = this.engine.sceneManager.menuElements['freddy-menu'];
        const staticFull = this.engine.sceneManager.menuElements['static-full'];
        if (!freddy || !staticFull) return;

        this.animate(
            'static-full',
            staticFull,
            30
        );

        this.animateJitter(
            'freddy-menu',
            freddy,
            8,
            3
        );
    }

    private animateFan() {
        if (this.engine.sceneManager.getSceneName() !== 'game') return;

        const fan = this.engine.sceneManager.officeElements['fan'];
        if (!fan) return;

        this.animate(
            'fan',
            fan,
            30
        );
    }

    private animateDoors() {
        if (this.engine.sceneManager.getSceneName() !== 'game') return;

        const lDoor = this.engine.sceneManager.officeElements['lDoor'];
        const rDoor = this.engine.sceneManager.officeElements['rDoor'];

        if (lDoor && this.ANIMATIONS['lDoor'].isPlaying) {
            // lDoor.style.opacity = "1";
            this.animateOnce(
                'lDoor',
                lDoor,
                30
            );
            // lDoor.style.opacity = "0";
        }

        if (rDoor && this.ANIMATIONS['rDoor'].isPlaying) {
            // rDoor.style.opacity = "1";
            this.animateOnce(
                'rDoor',
                rDoor,
                30
            );
            // rDoor.style.opacity = "0";
        }
    }

    public triggerDoorAnimation(side: 'left' | 'right') {
        if (this.engine.sceneManager.getSceneName() !== 'game') return;

        let doorState;
        let doorConfig;
        if (side === 'left') {
            doorState = this.animStates['lDoor'];
            doorConfig = this.ANIMATIONS['lDoor'];
        } else {
            doorState = this.animStates['rDoor'];
            doorConfig = this.ANIMATIONS['rDoor'];
        }

        if (!doorState) return;

        if (doorState.currentFrame === 0) {
            doorConfig.reverse = false;
            console.log(doorConfig.reverse);
        } else if (doorState.currentFrame === doorConfig.frameCount - 1) {
            doorConfig.reverse = true;
            console.log(doorConfig.reverse);
        }

        doorConfig.isPlaying = true;
        doorState.lastUpdateTime = this.timestamp;
    }

    private animateLights() {
        const office = this.engine.sceneManager.officeElements['office'];
        if (!office) return;

        let src = '';

        // aggiungere controlli per bonnie e chica
        if (this.engine.lLight) {
            src = '/programs/fnaf/office/officeInside/58.png';
        } else if (this.engine.rLight) {
            src = '/programs/fnaf/office/officeInside/127.png';
        } else {
            src = '/programs/fnaf/office/officeInside/126.png';

            if (office.getAttribute('src') !== src) {
                office.src = src;
            }

            return;
        }

        const animId = this.engine.lLight ? 'lLight' : 'rLight';
        const fps = 16;

        const state = this.animStates[animId];
        const msPerFrame = 1000 / fps;

        if (this.timestamp - state.lastUpdateTime > msPerFrame) {
            const rng = Math.random();

            if (rng <= 0.85) {
                if (office.getAttribute('src') !== src) {
                    office.src = src;
                }
            } else {
                if (office.getAttribute('src') !== '/programs/fnaf/office/officeInside/126.png') {
                    office.src = '/programs/fnaf/office/officeInside/126.png';
                }
            }

            state.lastUpdateTime = this.timestamp;
        }
    }

    public destroy() {
        cancelAnimationFrame(this.loopId);
    }
}