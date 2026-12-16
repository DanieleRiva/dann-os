import GameScene from "../scenes/GameScene";
import MenuScene from "../scenes/MenuScene";
import { Engine } from "./Engine";

export type SceneId =
    'menu'
    | 'game';

export class SceneManager {
    private engine: Engine;

    private readonly SCENES:
        Record<SceneId, React.FC<{ engine: Engine }>> = {
            'menu': MenuScene,
            'game': GameScene
        };
    private currentScene: SceneId = 'menu';

    constructor(engine: Engine) {
        this.engine = engine;
    }

    public onSceneChange?: ((newScene: SceneId) => void) | null = null;

    public changeScene(sceneId: SceneId) {
        console.log('bruhhhh');
        this.currentScene = sceneId;
        console.log(this.currentScene);
        console.log(sceneId);

        if (this.onSceneChange) {
            this.onSceneChange(this.currentScene);
        }

        switch (sceneId) {
            case "menu":
                // this.engine.audio.stopAllSounds();
                // this.engine.audio.playSound("static-long", 0.75, true);
                break;
            case "game":
                // this.engine.audio.stopAllSounds();
                // this.engine.audio.playSound("fan", 0.3, true);
                // this.engine.nightManager.start();
                break;
        }
    }

    public getScene() {
        return this.SCENES[this.currentScene];
    }

    public getSceneName() {
        return this.currentScene;
    }

    public destroy() {
    }
}