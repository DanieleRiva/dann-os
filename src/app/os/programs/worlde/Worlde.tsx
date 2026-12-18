import Window from "@/app/components/window"
import { WindowInstance } from "@/app/utils/interfaces"
import { useEffect, useState } from "react"
import { Engine } from './core/Engine'
import clsx from 'clsx';
import { SceneId } from './core/SceneManager';

const Wordle = ({ instance }: { instance: WindowInstance }) => {
    const [engine, setEngine] = useState<Engine>();
    const [currentSceneId, setCurrentSceneId] = useState<SceneId>('menu');

    useEffect(() => {
        const engine = new Engine();
        setEngine(engine);
        engine.init();
        engine.sceneManager.onSceneChange = (newScene) => {
            setCurrentSceneId(newScene);
        };

        return (() => {
            engine.destroy();
        });
    }, []);

    if (!engine) return;

    const CurrentScene = engine.sceneManager.getScene();

    return (
        <Window
            id={instance.instanceId}
            title={instance.title}
            icon={instance.icon}
            minWidth="500px"
            minHeight="450px"
            width="750px"
            height="600px"
            canResize
            canMinimize
            canFullscreen
        >
            <div
                className={
                    clsx(
                        'w-full h-full',
                        engine?.colors.backgroundColor,
                        engine?.colors.textColor
                    )}
            >
                <CurrentScene engine={engine} />
            </div>

        </Window>
    )
}

export default Wordle