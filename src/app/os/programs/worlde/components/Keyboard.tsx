import clsx from 'clsx'
import { LetterStatus } from '../core/Engine';

interface KeyboardProps {
    onKey: (key: string) => void
    statuses?: Partial<Record<string, LetterStatus>>
}

const ROWS = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE'],
];

const STATUS_BG: Record<LetterStatus, string> = {
    absent: 'bg-[var(--wordle-gray)]',
    present: 'bg-[var(--wordle-yellow)]',
    correct: 'bg-[var(--wordle-green)]',
}

const Keyboard = ({ onKey, statuses = {} }: KeyboardProps) => (
    <div
        className='w-full flex flex-col items-center gap-1.5'
        style={{ '--key': 'min((100cqw - 54px) / 10, (100cqh - 12px) / 3, 58px)' } as React.CSSProperties}
    >
        {ROWS.map((row, i) => (
            <div key={i} className='flex gap-1.5'>
                {i === 1 && <div className='flex-[0.5]' />}

                {row.map((key) => {
                    const status = statuses[key]
                    const isSpecial = key.length > 1

                    return (
                        <button
                            key={key}
                            type='button'
                            aria-label={key}
                            onClick={() => onKey(key)}
                            className={clsx(
                                'h-[var(--key)] shrink-0 flex items-center justify-center rounded-sm',
                                'font-bold text-[var(--wordle-text)] cursor-pointer select-none hover:brightness-125 transition-all duration-200 active:scale-80',
                                isSpecial ? 'w-[calc(var(--key)*1.5+3px)] text-xl' : 'w-[var(--key)] text-xl',
                                status ? STATUS_BG[status] : 'bg-[var(--wordle-lightgray)]',
                            )}
                        >
                            {key === 'BACKSPACE' ? '⌫' : key === 'ENTER' ? '⏎' : key}
                        </button>
                    )
                })}

                {i === 1 && <div className='flex-[0.5]' />}
            </div>
        ))}
    </div>
)

export default Keyboard