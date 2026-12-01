import { useEffect, useRef } from "react"
import { Engine } from "../core/Engine"

interface RightDoorProps {
    engine: Engine
}

const RightDoor = ({ engine }: RightDoorProps) => {
    const localRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (localRef.current) {
            engine.sceneManager.officeElements['rDoor'] = localRef.current;
        }

        return () => {
            localRef.current = null;
            engine.sceneManager.officeElements['rDoor'] = null;
        };
    }, [engine]);

    return (
        <img
            ref={localRef}
            src="/programs/fnaf/office/doorsAndLights/rDoor/0.png"
            className='
                absolute
                h-full
                -right-[17cqw]
                z-10
                max-w-none
                opacity-100
                will-change-transform
            '
            draggable={false}
        />
    )
}

export default RightDoor