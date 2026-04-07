"use client";

import "./Nav.component.scss";
import Image from "next/image";
import starImg from "@/public/images/star.svg";
import starRed from "@/public/images/star-red.svg";
import starWhite from "@/public/images/star-white.svg";
import { useEffect, useState } from "react";

interface NavProps {
    className: string;
}

export function Nav({ className }: NavProps) {
    const [timeLeft, setTimeLeft] = useState(120);
    const [redColor, setRedColor] = useState(false);
    const [whiteColor, setWhiteColor] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setWhiteColor(true);
                    setRedColor(false)
                    return 0;
                }

                if (prev <= 30) {
                    setRedColor(true);
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <nav className={`${className} bg-[#1D5B43] py-2`}>
            <div className="container flex flex-col items-center gap-1">
                <span className="font-montserrat text-white font-semibold text-[clamp(0.75rem,2vw,1.5rem)] leading-[130%]">
                    Успейте открыть пробную неделю
                </span>
                <div className="flex items-center justify-cente justify-between w-[clamp(7rem,13.5vw,10rem)]">
                    <Image alt="star" src={redColor ? starRed: whiteColor ? starWhite: starImg} />
                    <div
                        className={`flex items-center gap-1.5`}
                    >
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${whiteColor ? "text-white" : ""} leading-[110%] font-raleway text-[clamp(1.5rem,3.2vw,2.5rem)]`}>{minutes.toString().padStart(2, "0")}</span>
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${whiteColor ? "text-white" : ""} leading-[110%] font-raleway text-[clamp(1.5rem,3.2vw,2.5rem)]`}>:</span>
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${whiteColor ? "text-white" : ""} leading-[110%] font-raleway text-[clamp(1.5rem,3.2vw,2.5rem)]`}>{seconds.toString().padStart(2, "0")}</span>
                    </div>
                    <Image alt="star" src={redColor ? starRed: whiteColor ? starWhite: starImg}/>
                </div>
            </div>
        </nav>
    );
}
