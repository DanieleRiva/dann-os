'use client'

import React, { useEffect, useRef } from 'react'
import { Engine } from '../core/Engine'
import Office from './Office'
import OfficeLeftPanel from './OfficeLeftPanel'
import OfficeRightPanel from './OfficeRightPanel'
import FreddyNose from './FreddyNose'
import LeftDoor from './LetfDoor'
import Fan from './Fan'
import RightDoor from './RightDoor'

interface OfficeSpaceProps {
    engine: Engine
}

const OfficeSpace = ({ engine }: OfficeSpaceProps) => {
    const localRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.addEventListener("keydown", debugMenu);

        if (localRef.current) {
            engine.sceneManager.officeElements['officeSpace'] = localRef.current;
        }

        return (() => {
            localRef.current = null;
            engine.sceneManager.officeElements['officeSpace'] = null;
            window.removeEventListener("keydown", debugMenu);
        });
    }, [engine]);

    const debugMenu = (event: KeyboardEvent) => {
        if (event.key === 'F1') {
            engine.toggleDebug();
        }
    }

    return (
        <div
            ref={localRef}
            className='relative w-full h-full will-change-transform'
        >
            <Office engine={engine} />

            <OfficeLeftPanel engine={engine} />
            <OfficeRightPanel engine={engine} />

            <FreddyNose engine={engine} />

            <Fan engine={engine} />

            <LeftDoor engine={engine} />
            <RightDoor engine={engine} />
        </div>
    )
}

export default OfficeSpace