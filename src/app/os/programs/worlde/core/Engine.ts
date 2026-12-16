import { SceneManager } from "./SceneManager";

type color =
    'backgroundColor'
    | 'textColor'
    | 'grayColor'
    | 'yellowColor'
    | 'greenColor';

export class Engine {
    public colors: Record<color, string> = {
        'backgroundColor': 'bg-[#121213]',
        'textColor': 'text-[#ffffff]',
        'grayColor': 'bg-[#3a3a3c]',
        'yellowColor': 'bg-[#b59f3b]',
        'greenColor': 'bg-[#538d4e]',
    }
    public sceneManager: SceneManager;

    public constructor() {
        this.sceneManager = new SceneManager(this);
    }

    public destroy() {

    }
}