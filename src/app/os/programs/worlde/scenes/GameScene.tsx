import React, { useEffect, useState } from 'react'
import { Engine, KEY, KEYS, LetterStatus } from '../core/Engine'
import Keyboard from '../components/Keyboard'

interface GameSceneProps {
    engine: Engine
}

const GameScene = ({ engine }: GameSceneProps) => {
    const cols = engine.getLetters();
    const rows = engine.getAttempts();
    const isKey = (k: string): k is KEY => (KEYS as readonly string[]).includes(k)

    const [currentString, setCurrentString] = useState("");
    const [toast, setToast] = useState<string | null>("");
    const [results, setResults] = useState<LetterStatus[][]>([]);

    const keyDown = (e: KeyboardEvent) => {
        handleKey(e.key.toUpperCase().toString());
    }

    const handleKey = (key: string) => {
        if (!isKey(key)) return;

        if (key === 'ENTER') {
            const result = engine.checkCurrentString(currentString);

            if (typeof result === 'string') {
                if (result === 'notFound') setToast("Not in word list!");
                if (result === 'short') setToast("Not enough letters!");
            } else {
                setResults((prev) => [...prev, result]);
                console.log(result);
            }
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

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(null), 3000);
        
        return () => clearTimeout(timer);
    }, [toast]);

    return (
        <div className='w-full h-full flex flex-col gap-4 items-center p-8'>
            {toast && (
                <div className='fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-md bg-[var(--wordle-text)] px-4 py-3 font-bold text-[var(--wordle-bg)] shadow-lg'>
                    {toast}
                </div>
            )}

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