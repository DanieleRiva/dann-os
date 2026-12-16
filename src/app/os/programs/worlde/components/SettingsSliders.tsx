import React, { useState } from 'react'
import { Engine } from '../core/Engine'

interface SettingsSlidersProps {
    engine: Engine
}

const SettingsSliders = (props: SettingsSlidersProps) => {
    const [difficulty, setDifficulty] = useState(3);
    const [letters, setLetters] = useState(5);

    const changeDifficulty = (value: number) => {
        setDifficulty(value);
        props.engine.setDifficulty(value);
    }

     const changeLetters = (value: number) => {
        setLetters(value);
        props.engine.setLetters(value);
    }

    return (
        <div className='flex flex-col gap-2 items-center justify-center m-auto'>
            <div className='flex flex-col gap-2'>
                <label htmlFor='small-range' className=''>Difficulty</label>
                <input
                    id='small-range'
                    type='range'
                    step={1}
                    min={1}
                    max={5}
                    value={difficulty}
                    onChange={(event) => { changeDifficulty(Number(event.target.value)); }}
                    className='w-full h-1 bg-[var(--wordle-green)] rounded-full appearance-none cursor-grab'>
                </input>

                <span className='text-2xl text-center'>
                    {difficulty === 1 && '😇'}
                    {difficulty === 2 && '🙂'}
                    {difficulty === 3 && '😐'}
                    {difficulty === 4 && '😠'}
                    {difficulty === 5 && '😡'}
                </span>
            </div>

            <div className='flex flex-col gap-2'>
                <label htmlFor='small-range' className=''>Letters</label>
                <input
                    id='small-range'
                    type='range'
                    step={1}
                    min={4}
                    max={10}
                    value={letters}
                    onChange={(event) => { changeLetters(Number(event.target.value)); }}
                    className='w-full h-1 bg-[var(--wordle-green)] rounded-full appearance-none cursor-grab'>
                </input>

                <span className='text-2xl text-center'>
                    {letters === 4 && '4️⃣'}
                    {letters === 5 && '5️⃣'}
                    {letters === 6 && '6️⃣'}
                    {letters === 7 && '7️⃣'}
                    {letters === 8 && '8️⃣'}
                    {letters === 9 && '9️⃣'}
                    {letters === 10 && '🔟'}
                </span>
            </div>
        </div>
    )
}

export default SettingsSliders