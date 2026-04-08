export type Tariff = {
  id: string
  period: string
  price: number
  full_price: number
  is_best: boolean
  text: string
}

const TARIFFS_API_URL = "https://t-core.fit-hub.pro/Test/GetTariffs"

export async function getTariffs(): Promise<Tariff[]> {
  const response = await fetch(TARIFFS_API_URL, { cache: "no-store" })

  if (!response.ok) {
    throw new Error(`Failed to fetch tariffs: ${response.status} ${response.statusText}`)
  }

  return response.json() as Promise<Tariff[]>
}
