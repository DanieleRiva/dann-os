"use client"

import { useWindowStore } from '@/store/useWindowStore';
import React, { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx';
import { Rnd } from 'react-rnd';

interface WindowProps {
    id: string,
    title?: string,
    icon?: string,
    width?: string,
    minWidth?: string,
    height?: string,
    minHeight?: string,
    openMaximized?: boolean,
    openFullscreen?: boolean,
    canResize?: boolean,
    canMinimize?: boolean,
    canFullscreen?: boolean,
    className?: string,
    children: React.ReactNode
}

const Window = ({
    id,
    title = "Window title",
    icon,
    width = "600px",
    minWidth = "400px",
    height = "400px",
    minHeight = "400px",
    openMaximized,
    openFullscreen,
    canResize = true,
    canMinimize = true,
    canFullscreen = false,
    className,
    children
}: WindowProps) => {
    const {
        windowPositions,
        setWindowPosition,
        windowSizes,
        setWindowSize,
        minimizeWindow,
        closeWindow,
        focusWindow,
        focusedWindow,
        minimizedWindows,
        hoveredSnapArea,
        setHoveredSnapArea
    } = useWindowStore();

    const [isMounted, setIsMounted] = useState(false);
    const [lastWindowState, setLastWindowState] = useState<{ width: number, height: number, x: number, y: number } | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isResizing, setIsResizing] = useState(false);
    const initialWindowStateApplied = useRef(false);
    const snapRange = 24;

    const initialWidth = windowSizes[id]?.width ?? parseInt(width);
    const initialHeight = windowSizes[id]?.height ?? parseInt(height);

    const currentWidth = windowSizes[id]?.width ?? parseInt(width);
    const currentHeight = windowSizes[id]?.height ?? parseInt(height);

    const currentX = windowPositions[id]?.x ?? (typeof window !== "undefined" ? (window.innerWidth / 2) - (currentWidth / 2) : 0);
    const currentY = windowPositions[id]?.y ?? (typeof window !== "undefined" ? (window.innerHeight / 2) - (currentHeight / 2) : 0);

    const initialX = windowPositions[id]?.x ?? (
        typeof window !== "undefined"
            ? (window.innerWidth / 2) - (initialWidth / 2)
            : null
    );
    const initialY = windowPositions[id]?.y ?? (
        typeof window !== "undefined"
            ? (window.innerHeight / 2) - (initialHeight / 2)
            : null
    )

    const exitFromFullscreen = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && isFullscreen()) {
            toggleFullscreen();
        }
    }

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (isMounted && openMaximized && !isMaximized() && !initialWindowStateApplied.current) {
            initialWindowStateApplied.current = true;

            setLastWindowState({
                width: parseInt(width),
                height: parseInt(height),
                x: (window.innerWidth / 2) - (parseInt(width) / 2),
                y: (window.innerHeight / 2) - (parseInt(height) / 2)
            });

            toggleMaximize();
        } else if (isMounted && openFullscreen && !isFullscreen() && !initialWindowStateApplied.current) {
            initialWindowStateApplied.current = true;

            setLastWindowState({
                width: parseInt(width),
                height: parseInt(height),
                x: (window.innerWidth / 2) - (parseInt(width) / 2),
                y: (window.innerHeight / 2) - (parseInt(height) / 2)
            });

            toggleFullscreen();
        }

        window.addEventListener("keydown", exitFromFullscreen);
        return () => window.removeEventListener("keydown", exitFromFullscreen);
    }, [isMounted, openMaximized, openFullscreen, currentWidth, currentHeight, currentX, currentY, lastWindowState]);

    if (!isMounted) return null;

    const isFocused = focusedWindow === id;
    const isMinimized = minimizedWindows.includes(id);
    const zIndex = isFocused ? 21 : 20;

    const isMaximized = () => {
        if (currentWidth === window.innerWidth &&
            currentHeight === window.innerHeight - 64 &&
            currentX === 0 &&
            currentY === 0
        ) return true;
        return false;
    }

    function toggleMaximize() {
        if (!isMaximized()) {
            setLastWindowState({
                x: currentX,
                y: currentY,
                width: currentWidth,
                height: currentHeight,
            });

            setWindowSize(
                id,
                { width: window.innerWidth, height: window.innerHeight - 64 }
            );

            setWindowPosition(
                id,
                { x: 0, y: 0 }
            );
        } else if (lastWindowState) {
            setWindowSize(
                id,
                { width: lastWindowState.width, height: lastWindowState.height }
            );

            setWindowPosition(
                id,
                { x: lastWindowState.x, y: lastWindowState.y }
            );
        }
    }

    const isFullscreen = () => {
        if (currentWidth === window.innerWidth &&
            currentHeight === window.innerHeight &&
            currentX === 0 &&
            currentY === 0
        ) return true;
        return false;
    }

    function toggleFullscreen() {
        if (!isFullscreen()) {
            setLastWindowState({
                x: currentX,
                y: currentY,
                width: currentWidth,
                height: currentHeight,
            });

            setWindowSize(
                id,
                { width: window.innerWidth, height: window.innerHeight }
            );

            setWindowPosition(
                id,
                { x: 0, y: 0 }
            );

            alert("Press ESC to leave fullscreen mode.")
        } else if (lastWindowState) {
            setWindowSize(
                id,
                { width: lastWindowState.width, height: lastWindowState.height }
            );

            setWindowPosition(
                id,
                { x: lastWindowState.x, y: lastWindowState.y }
            );
        }
    }

    function snap(location: "left" | "right", screenW: number, screenH: number) {
        if (location === "left") {
            setWindowSize(id, { width: screenW / 2, height: screenH });
            setWindowPosition(id, { x: 0, y: 0 });
        } else if (location === "right") {
            setWindowSize(id, { width: screenW / 2, height: screenH });
            setWindowPosition(id, { x: screenW / 2, y: 0 });
        }

        setLastWindowState({
            x: currentX,
            y: currentY,
            width: currentWidth,
            height: currentHeight,
        })
    }

    return (
        <Rnd
            position={{
                x: initialX ?? 0,
                y: initialY ?? 0
            }}
            size={{
                width: initialWidth,
                height: initialHeight
            }}
            minHeight={minHeight}
            minWidth={minWidth}
            onDragStart={() => {
                setIsDragging(true);
            }}
            onDrag={(e, d) => {
                const mouseEvent = e as MouseEvent;
                const cursorX = mouseEvent.clientX;
                const cursorY = mouseEvent.clientY;
                const screenW = window.innerWidth;

                if (cursorX <= snapRange) {
                    setHoveredSnapArea("left");
                } else if (cursorX >= screenW - snapRange) {
                    setHoveredSnapArea("right");
                } else if (cursorY <= snapRange) {
                    setHoveredSnapArea("top");
                } else {
                    setHoveredSnapArea(null);
                }
            }}
            onDragStop={(e, d) => {
                setIsDragging(false);
                setHoveredSnapArea(null);

                const mouseEvent = e as MouseEvent;
                const cursorX = mouseEvent.clientX;
                const cursorY = mouseEvent.clientY;
                const screenW = window.innerWidth;
                const screenH = !isFullscreen() ? window.innerHeight - 64 : window.innerHeight;

                if (cursorX <= snapRange) {
                    snap("left", screenW, screenH);
                } else if (cursorX >= screenW - snapRange) {
                    snap("right", screenW, screenH);
                } else if (cursorY <= snapRange) {
                    toggleMaximize();
                } else {
                    setWindowPosition(id, { x: d.x, y: d.y });
                }
            }}
            onResizeStart={() => {
                focusWindow(id);
                setIsResizing(true);
            }}
            onResizeStop={(e, direction, ref, delta, position) => {
                setWindowSize(id, {
                    width: parseInt(ref.style.width),
                    height: parseInt(ref.style.height)
                });
                setWindowPosition(id, position);
                setIsResizing(false);
            }}
            onMouseDown={() => focusWindow(id)}
            enableResizing={canResize}
            dragHandleClassName="window-drag-handle"
            style={{ zIndex }}
            bounds="window"
            className={
                clsx(
                    "absolute flex flex-col",
                    "rounded-lg",
                    (focusedWindow === id) && "aero-shadow",
                    !isMinimized ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none",
                    !isDragging && !isResizing ? "transition-all" : "transition-opacity",
                    isMaximized() && "!rounded-none !border-none",
                    !isFullscreen() ? "border border-white/40" : "!z-40"
                )
            }
        >
            <div className={clsx(
                'flex flex-col w-full h-full select-none',
                !isMaximized() ? "rounded-lg" : "",
                !isFullscreen() ? "px-2 pb-2 bg-blur bg-blur-texture" : ""
            )}>
                <div
                    className={clsx(
                        "h-10 items-center justify-between select-none w-full z-20 window-drag-handle",
                        !isDragging ? "cursor-grab" : "cursor-grabbing",
                        !isFullscreen() ? "flex" : "hidden"
                    )}
                    onDoubleClick={() => { canResize && toggleMaximize() }}
                >
                    <div className="flex items-center gap-2 text-white/90 text-lg font-medium shadow-black drop-shadow-md">
                        {icon && <img src={icon} draggable={false} alt="icon" className="w-5 h-5 drop-shadow-sm" />}
                        <span style={{ textShadow: "0px 0px 4px rgba(0,0,0,0.6)" }}>{title}</span>
                    </div>

                    <div
                        onMouseDown={(e) => e.stopPropagation()}
                        className="flex h-full items-start"
                    >
                        {canMinimize && <button
                            onClick={() => minimizeWindow(id)}
                            className="w-10 h-7 flex justify-center items-center hover:bg-white/20 hover:backdrop-brightness-125 transition-colors group rounded-bl-md border-l-2 border-b-2 border-r-1 border-white/10 cursor-pointer"
                            title='Minimize'
                            >

                            <div className="w-2.5 h-0.5 bg-white/90 mt-0.5 shadow-sm group-hover:bg-white"></div>
                        </button>}

                        {canResize && <button
                            onClick={() => toggleMaximize()}
                            className={clsx(
                                "w-10 h-7 flex items-center justify-center hover:bg-white/20 hover:backdrop-brightness-125 transition-colors group border-b-2 border-x-1 border-white/10 cursor-pointer",
                                canMinimize ? "" : "rounded-bl-md")
                            }
                            title='Maximize'
                            >
                            <div className="w-2.5 h-2.5 border-[1.5px] border-white/90 shadow-sm group-hover:border-white">
                                <div className="border-t-[1.5px] border-white/90 w-full opacity-60"></div>
                            </div>
                        </button>}

                        {canFullscreen && <button
                            onClick={() => toggleFullscreen()}
                            className={clsx(
                                "w-10 h-7 flex items-center justify-center hover:bg-white/20 hover:backdrop-brightness-125 transition-colors group border-b-2 border-x-1 border-white/10 cursor-pointer",
                                canMinimize ? "" : "rounded-bl-md")
                            }
                            title='Fullscreen'
                            >
                            ✥
                        </button>}

                        <button
                            onClick={() => closeWindow(id)}
                            className={clsx(
                                "w-14 h-7 flex items-center justify-center hover:bg-red-500/90 transition-colors group rounded-br-md border-l-1 border-b-2 border-r-2 border-white/10 cursor-pointer",
                                (!canResize && !canMinimize) && "rounded-bl-md")
                            }
                            title='Close'
                            >
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L9 9M9 1L1 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className={clsx(
                    "flex-1 w-full h-full relative overflow-hidden bg-white text-black",
                    className
                )}>
                    <div className="w-full h-full">
                        {children}
                    </div>
                </div>
            </div>
        </Rnd >
    )
}

export default Window