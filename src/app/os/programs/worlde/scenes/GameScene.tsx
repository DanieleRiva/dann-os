import React from 'react'
import { Engine } from '../core/Engine'
import clsx from 'clsx'

interface GameSceneProps {
    engine: Engine
}

const GameScene = ({ engine }: GameSceneProps) => {
    const cols = engine.getLetters();
    const rows = engine.getAttempts();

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

            <div
                className="grid gap-2"
                style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    width: `min(100%, 400px)`,
                }}
            >
                {Array.from({ length: cols * rows }).map((_, i) => (
                    <div
                        key={i}
                        className="aspect-square border-2 border-[var(--wordle-gray)]"
                    />
                ))}
            </div>

        </div>
    )
}

export default GameScene