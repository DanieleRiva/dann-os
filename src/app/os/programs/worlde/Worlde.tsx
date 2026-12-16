import Window from "@/app/components/window"
import { WindowInstance } from "@/app/utils/interfaces"
import { useEffect, useState } from "react"
import { Engine } from './core/Engine'
import clsx from 'clsx';

const Wordle = ({ instance }: { instance: WindowInstance }) => {
    const [engine, setEngine] = useState<Engine>();

    useEffect(() => {
        const engine = new Engine();
        setEngine(engine);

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
            width="500px"
            height="450px"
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