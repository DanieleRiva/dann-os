import React, { useEffect, useState } from 'react'
import { Engine, KEY, KEYS } from '../core/Engine'
import Keyboard from '../components/Keyboard'

interface GameSceneProps {
    engine: Engine
}

const GameScene = ({ engine }: GameSceneProps) => {
    const cols = engine.getLetters();
    const rows = engine.getAttempts();
    const isKey = (k: string): k is KEY => (KEYS as readonly string[]).includes(k)

    const [currentString, setCurrentString] = useState("");

    const keyDown = (e: KeyboardEvent) => {
        handleKey(e.key.toUpperCase().toString());
    }

    const handleKey = (key: string) => {
        if (!isKey(key)) return;

        if (key === 'ENTER') {
            engine.checkCurrentString();
        } else if (key === 'BACKSPACE') {
            setCurrentString((prev) => prev.substring(0, prev.length - 1));
        } else if (currentString.length < engine.getLetters()) {
            setCurrentString((prev) => prev += key);
        }
    }

    useEffect(() => {
        window.addEventListener('keydown', keyDown);

        return () => window.removeEventListener('keydown', keyDown);
    });

    return (
        <div className='w-full h-full flex flex-col gap-4 items-center p-8'>

            <div
                className='grid gap-2'
                style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    width: `min(100%, 400px, 52dvh * ${cols / rows})`,
                }}
            >
                {Array.from({ length: cols * rows }).map((_, i) => (
                    <div
                        key={i}
                        className='aspect-square border-2 border-[var(--wordle-gray)] 
                        flex items-center justify-center font-bold text-2xl'
                    >
                        {currentString[i]}
                    </div>
                ))}
            </div>

            <div className='flex-1 min-h-0 w-full [container-type:size]'>
                <Keyboard onKey={(key) => handleKey(key)} />
            </div>

        </div>
    )
}

export default GameScene