import "./Tariffs.component.scss"
import type { Tariff } from "@/app/lib/services/tariffs"

interface TariffsProps {
    className: string
    tariffs: Tariff[]
}

export function TariffsComponent({ className, tariffs }: TariffsProps) {
    return (
        <section className={`${className} container`}>
            <h1 className="text-white font-montserrat font-bold leading-[110%] text-[clamp(1.37rem,3.2vw,2.5rem)] mt-[clamp(1.25rem,4.25vw,3.125rem)]">
                Выбери подходящий для себя <span className="text-plans-yellow">тариф</span>
            </h1>

        </section>
    )
}
