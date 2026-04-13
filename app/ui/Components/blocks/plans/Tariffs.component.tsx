import "./Tariffs.component.scss"
import type { Tariff } from "@/app/lib/services/tariffs"
import { CardComponent } from "../../elements/cards/Card.component"
import manImg from "@/public/images/tariffs/man.png" 
import Image from "next/image"

interface TariffsProps {
    className: string
    tariffs: Tariff[]
}

export function TariffsComponent({ className, tariffs }: TariffsProps) {

    const tariffElements =  tariffs.map(tariff =>
        <CardComponent className="" tariff={tariff} key={tariff.id}/>
    )

    return (
        <section className={`${className} container-fluid `}>
            <h1 className="text-white font-montserrat font-bold leading-[110%] text-[clamp(1.37rem,3.2vw,2.5rem)] mt-[clamp(1.25rem,4.25vw,3.125rem)] mb-[clamp(1.5rem,9vw,6.87rem)]">
                Выбери подходящий для себя <span className="text-plans-yellow">тариф</span>
            </h1>
            <div className="flex items-center lg:gap-[clamp(2rem,7.2vw,5.5rem)] mb-[clamp(1.375rem,5.4vw,4.125rem)]">
                <div className="relative">
                    <Image alt="man's physique" src={manImg} className="w-[clamp(6.25rem,31.25vw,23.75rem)]" />
                    <span className="absolute w-full bottom-0 left-0 h-[clamp(1.25rem,6.57vw,5rem)] bg-linear-to-t from-gray-bg to-[#23282900]"></span>
                </div>
                <div className="grid grid-cols-3 lg:grid-rows-[190px_335px] w-[min(100vw,748px)] gap-3.5">                
                    {tariffElements}
                </div>
            </div>
        </section>
    )
}
