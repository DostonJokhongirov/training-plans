"use client";

import "./Nav.component.scss";
import Image from "next/image";
import starImg from "@/public/images/star.svg";
import starRed from "@/public/images/star-red.svg";
import starWhite from "@/public/images/star-white.svg";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { setRedColor, setDiscountEnd } from '@/app/store/timerSlice';
import type { RootState } from '@/app/store/store';

interface NavProps {
    className: string;
}

export function Nav({ className }: NavProps) {
    const [timeLeft, setTimeLeft] = useState(120);
    const redColor = useSelector((state: RootState) => state.timer.redColor);
    const discountEnd = useSelector((state: RootState) => state.timer.discountEnd);
    const dispatch = useDispatch();

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    dispatch(setDiscountEnd(true));
                    dispatch(setRedColor(false))
                    return 0;
                }

                if (prev <= 30) {
                    dispatch(setRedColor(true));
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [dispatch]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
        <nav className={`${className} bg-[#1D5B43] py-2`}>
            <div className="container-fluid flex flex-col items-center gap-1">
                <span className="font-montserrat text-white font-semibold text-[clamp(0.75rem,2vw,1.5rem)] leading-[130%]">
                    Успейте открыть пробную неделю
                </span>
                <div className="flex items-center justify-cente justify-between w-[clamp(7rem,13.5vw,10rem)]">
                    <Image alt="star" src={redColor ? starRed: discountEnd ? starWhite: starImg} />
                    <div
                        className={`flex items-center gap-1.5 ${redColor ? "animate-pulse": ""}`}
                    >
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${discountEnd ? "text-white" : ""} timer`}>{minutes.toString().padStart(2, "0")}</span>
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${discountEnd ? "text-white" : ""} timer`}>:</span>
                        <span className={`${redColor ? "text-timer-red" : "text-timer-gold"} ${discountEnd ? "text-white" : ""} timer`}>{seconds.toString().padStart(2, "0")}</span>
                    </div>
                    <Image alt="star" src={redColor ? starRed: discountEnd ? starWhite: starImg}/>
                </div>
            </div>
        </nav>
    );
}
