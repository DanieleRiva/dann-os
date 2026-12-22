import React, { useEffect, useState } from 'react'
import { Engine, KEY, KEYS, LetterStatus } from '../core/Engine'
import Keyboard, { Key } from '../components/Keyboard'

interface GameSceneProps {
    engine: Engine
}

const GameScene = ({ engine }: GameSceneProps) => {
    const cols = engine.getLetters();
    const rows = engine.getAttempts();

    const isKey = (k: string): k is KEY => (KEYS as readonly string[]).includes(k)

    const [canWrite, setCanWrite] = useState(true);

    const [currentString, setCurrentString] = useState("");
    const [guesses, setGuesses] = useState<string[]>([]);
    const [toast, setToast] = useState<string | null>("");
    const [results, setResults] = useState<LetterStatus[][]>([]);
    const [hasWon, setHasWon] = useState(false);
    const [hasLost, setHasLost] = useState(false);
    const [statuses, setStatuses] = useState<Partial<Record<Key, LetterStatus>>>({});

    const keyDown = (e: KeyboardEvent) => {
        handleKey(e.key.toUpperCase().toString());
    }

    const handleKey = (key: string) => {
        if (!isKey(key) || !canWrite) return;

        if (key === 'ENTER') {
            const result = engine.checkCurrentString(currentString);

            if (typeof result === 'string') {
                if (result === 'notFound') setToast("Not in word list!");
                if (result === 'short') setToast("Not enough letters!");
            } else {
                setGuesses((prev) => [...prev, currentString]);
                setResults((prev) => [...prev, result]);

                let counter = 0;
                result.forEach((status, counter) => {
                    const key = currentString[counter];

                    setStatuses(prev => ({
                        ...prev,
                        [key]: status,
                    }));
                    console.log(currentString[counter]);

                    counter++;
                });

                setCurrentString('');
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

    useEffect(() => {
        if (!results || results.length === 0) return;

        const lastResult = results[results.length - 1];

        if (lastResult.every((guess) => guess === 'correct')) {
            setHasWon(true);
            setCanWrite(false);

            const n = guesses.length;
            switch (n) {
                case 1:
                    setToast('Genius!');
                    break;
                case 2:
                    setToast('Impressive!');
                    break;
                case rows:
                    setToast('Phew!');
                    break;
                default:
                    setToast('Nice!');
                    break;
            }
        } else if (guesses.length === rows) {
            setHasLost(true);
            setCanWrite(false);

            setToast(engine.getHiddenWord());
        }
    }, [results, guesses]);

    function restartGame() {
        setCurrentString('');
        setGuesses([]);
        setCanWrite(true);
        setHasLost(false);
        setHasWon(false);
        setResults([]);

        engine.startGame(engine.getLanguage());
    }

    const getCellBackground = (cellStatus: LetterStatus) => {
        if (cellStatus === 'absent') return 'var(--wordle-gray)';
        if (cellStatus === 'present') return 'var(--wordle-yellow)';
        if (cellStatus === 'correct') return 'var(--wordle-green)';
    }

    return (
        <div className='w-full h-full flex flex-col gap-4 items-center p-8 relative'>
            {toast && (
                <div className='fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-md bg-[var(--wordle-text)] px-4 py-3 font-bold text-[var(--wordle-bg)] shadow-lg'>
                    {toast}
                </div>
            )}


            <div
                className='flex flex-row gap-2 !absolute right-8 w-fit px-4 py-2 rounded-md z-40'
            >
                {(hasWon || hasLost) && (
                    <div
                        onClick={() => restartGame()}
                        className='bg-[var(--wordle-green)] text-[var(--wordle-text)] px-4 py-2 w-fit rounded-md cursor-pointer flex items-center justify-center transition-transform hover:scale-110'
                    >
                        ⟲
                    </div>
                )}

                <div
                    onClick={() => engine.endGame()}
                    className='bg-[var(--wordle-lightgray)] text-[var(--wordle-text)] px-4 py-2 w-fit rounded-md cursor-pointer transition-transform hover:scale-110'
                >
                    LEAVE
                </div>
            </div>


            <div
                className='flex flex-col gap-2 items-center justify-center'
                style={{
                    width: `min(100%, 400px, 52dvh * ${cols / rows})`
                }}
            >
                {Array.from({ length: rows }).map((_, rowIndex) => (
                    <div
                        key={rowIndex}
                        className='flex flex-row gap-2 w-full'
                    >
                        {Array.from({ length: cols }).map((_, colIndex) => {
                            const cellStatus = results[rowIndex]?.[colIndex];

                            const currentLetter =
                                rowIndex < guesses.length ?
                                    guesses[rowIndex]?.[colIndex]
                                    :
                                    rowIndex === guesses.length ?
                                        currentString[colIndex]
                                        :
                                        '';

                            return (
                                <div
                                    key={colIndex}
                                    className='
                                        aspect-square border-2 border-[var(--wordle-gray)]
                                        flex items-center justify-center font-bold text-2xl flex-1 transition-all duration-300 hover:scale-110
                                    '
                                    style={{
                                        backgroundColor: getCellBackground(cellStatus),
                                        border: getCellBackground(cellStatus)
                                    }}
                                >
                                    {currentLetter}
                                </div>
                            )
                        })}

                    </div>
                ))}
            </div>

            <div className='flex-1 min-h-0 w-full [container-type:size]'>
                <Keyboard onKey={(key) => handleKey(key)} statuses={statuses} />
            </div>

        </div>
    )
}

export default GameScene