"use client";

import { useSelector } from "react-redux";
import "./Card.component.scss"
import type { Tariff } from "@/app/lib/services/tariffs"
import type { RootState } from '@/app/store/store';


interface CardProps {
    className: string;
    tariff: Tariff
}

export function CardComponent({ className, tariff }: CardProps) {
    const discountEnd = useSelector((state: RootState) => state.timer.discountEnd);
    const discount = Math.round(100 - ((tariff.price / tariff.full_price) * 100))
    console.log(discount);

    return (
        <article className={`${className} xl:pt-17.5 xl:pb-6.75 bg-card-gray rounded-[40px] overflow-hidden relative border-border-gray border-2 ${tariff.is_best ? "is-best": "order-2"}`}>
            <span className="absolute -translate-y-[50%] top-0 lg:left-12.5 px-[clamp(0.375rem,0.65vw,0.5rem)] rounded-b-lg discount pt-11 pb-0.75 xs:pb-1.25" >-{discount}%</span>
            <div className="flex xl:flex-col gap-7 5 items-center">
                <span className="font-montserrat font-medium text-white text-[clamp(1rem,2.1vw,1.5rem)]">{tariff.period}</span>
                <div className="flex flex-col items-end">
                    <span className={`leading-[100%] font-semibold font-montserrat text-[clamp(1.8rem,4.1vw,3.1rem)] ${tariff.is_best ? "text-plans-yellow": "text-white"}`}>{tariff.price} ₽</span>
                    <span className="leading-[120%] text-full-price-gray font-normal font-montserrat text-[clamp(0.87rem,1.9vw,1.5rem)] line-through">{tariff.full_price} ₽</span>
                </div>
            </div>
        </article>
    )
}