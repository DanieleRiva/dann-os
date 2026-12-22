interface ButtonProps {
    flag?: string,
    text: string,
    action?: () => void
}

const Button = (props: ButtonProps) => {
    return (
        <button className="
            py-3 rounded-full transition-all cursor-pointer border-2 border-[var(--wordle-green)] 
            hover:border-[var(--wordle-gray)] hover:bg-[var(--wordle-green)] 
            flex flex-row justify-center gap-3

            relative overflow-hidden duration-[300ms] hover:shadow-[0_5px_10px_rgba(0,0,0,0.3)] focus-visible:shadow-[0_5px_10px_rgba(0,0,0,0.3)] before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.6)_50%,transparent_70%)] before:-translate-x-[120%] before:skew-x-[-20deg] motion-safe:hover:before:animate-hover-shine motion-safe:focus-visible:before:animate-hover-shine"
            onClick={props.action}
        >
            {props?.flag && <span>{props.flag}</span>}

            {props.text}
        </button >
    )
}

export default Button