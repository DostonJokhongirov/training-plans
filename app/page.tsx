import { TariffsComponent } from "./ui/Components/blocks/plans/Tariffs.component";
import { getTariffs } from "./lib/services/tariffs";

export default async function Home() {
    const tariffs = await getTariffs();
    
    return (
        <main>
            <TariffsComponent className="animate-appear" tariffs={tariffs} />
        </main>
    );
}
