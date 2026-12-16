import clsx from "clsx"
import { Engine } from "../core/Engine";

interface MenuSceneProps {
    engine: Engine
}

const MenuScene = ({ engine }: MenuSceneProps) => {
    return (
        <div className="w-full h-full flex flex-col gap-8 items-center p-8">
            <h1 className="text-4xl font-bold">WORDLE <span className="align-super text-xs">fake</span></h1>

            <div className="flex flex-col gap-4">
                <button className={clsx(
                    'py-3 px-12 rounded-full',
                    engine.colors.greenColor
                )}>🇬🇧 Play</button>

                <button className={clsx(
                    'py-3 px-12 rounded-full',
                    engine.colors.greenColor
                )}>🇮🇹 Play</button>
            </div>
        </div>
    )
}

export default MenuScene