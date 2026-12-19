import clsx from "clsx"
import { Engine, Lang } from "../core/Engine";
import Button from "../components/Button";
import SettingsSliders from '../components/SettingsSliders';

interface MenuSceneProps {
    engine: Engine
}

const MenuScene = ({ engine }: MenuSceneProps) => {
    const startGame = (lang: Lang) => {
        engine.startGame(lang);
    }

    return (
        <div className="w-full h-full flex flex-col gap-24 items-center p-8">
            <h1 className="text-4xl font-bold">
                {
                    'WORDLE'.split('').map((char, index) => (
                        <span
                            key={index}
                            className='transition-all hover:translate-y-5'
                        >
                            {char}
                        </span>
                    ))
                }
                <span className="align-super text-xs">fake</span>
            </h1>

            <div className="flex flex-col gap-6">
                <Button engine={engine} flag='🇬🇧' text='Play' startGame={() => startGame('en')} />

                <Button engine={engine} flag='🇮🇹' text='Play' startGame={() => startGame('it')} />

                <SettingsSliders engine={engine} />
            </div>
        </div>
    )
}

export default MenuScene