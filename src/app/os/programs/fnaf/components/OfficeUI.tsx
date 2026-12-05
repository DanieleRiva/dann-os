import { useEffect, useRef } from "react";
import { Engine } from "../core/Engine"

interface OfficeUIProps {
    engine: Engine
}

const OfficeUI = ({ engine }: OfficeUIProps) => {
    const hourRef = useRef<HTMLSpanElement>(null);
    const debugRef = useRef<HTMLDivElement>(null);
    const powerLeftRef = useRef<HTMLSpanElement>(null);
    const powerUsageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        if (hourRef.current) {
            engine.sceneManager.officeElements['hourUI'] = hourRef.current;
        }

        if (debugRef.current) {
            engine.sceneManager.officeElements['debugUI'] = debugRef.current;
        }

        if (powerLeftRef.current) {
            engine.sceneManager.officeElements['powerLeftUI'] = powerLeftRef.current;
        }

        if (powerUsageRef.current) {
            engine.sceneManager.officeElements['powerUsageUI'] = powerUsageRef.current;
        }

        return (() => {
            hourRef.current = null;
            debugRef.current = null;
            powerLeftRef.current = null;
            powerUsageRef.current = null;
            engine.sceneManager.officeElements['hourUI'] = null;
            engine.sceneManager.officeElements['powerLeftUI'] = null;
            engine.sceneManager.officeElements['powerUsageUI'] = null;
        });
    }, [engine]);

    return (
        <>
            <div
                className='
                    text-white
                    absolute
                    top-[2cqw]
                    right-[2cqw]
                    flex flex-col items-center
                '
            >
                <span className="text-[2.5cqw]" ref={hourRef}>12 AM</span>
                <span className="text-[1.25cqw]">Night {engine.nightManager.getNight()}</span>
            </div>

            <div
                className='
                    text-white
                    absolute
                    bottom-[2cqw]
                    left-[2cqw]
                    flex flex-col items-start
                '
            >
                <span className="text-[1.5cqw]" ref={powerLeftRef} >Power left: 100%</span>
                <span className="text-[1.5cqw] flex flex-row gap-2">
                    Usage:
                    <img src="/programs/fnaf/office/doorsAndLights/power/0.png"  ref={powerUsageRef} />
                </span>
            </div>

            <div
                className='
                    text-green-200
                    absolute
                    top-[2cqw]
                    left-[2cqw]
                    flex flex-col
                    text-[1cqw]
                '
                ref={debugRef}
            >
            </div>
        </>
    )
}

export default OfficeUI