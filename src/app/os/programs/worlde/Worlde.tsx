import Window from "@/app/components/window"
import { WindowInstance } from "@/app/utils/interfaces"

const Wordle = ({ instance }: { instance: WindowInstance }) => {
    return (
        <Window
            id={instance.instanceId}
            title={instance.title}
            icon={instance.icon}
            minWidth="210px"
            minHeight="50px"
            width="400px"
            height="450px"
            canResize
            canMinimize={true}
        >
            <div
                className='
                    w-full 
                    h-full 
                '
            >
                WORDLE
            </div>

        </Window>
    )
}

export default Wordle