export type ShipmentStatus = "In Transit" | "Customs Hold" | "Delivered";

export type RouteStep = "origin" | "port" | "customs" | "destination";

export interface Shipment {
  id: string;
  route: string;
  origin: string;
  port: string;
  customs: string;
  destination: string;
  status: ShipmentStatus;
  eta: string;
  carrier: string;
  currentStep: RouteStep;
}

export const shipments: Shipment[] = [
  {
    id: "SHP-2847",
    route: "Addis Ababa → Djibouti → Rotterdam",
    origin: "Addis Ababa",
    port: "Djibouti",
    customs: "Rotterdam",
    destination: "Amsterdam",
    status: "In Transit",
    eta: "Jun 24, 2026",
    carrier: "Maersk Line",
    currentStep: "port",
  },
  {
    id: "SHP-3102",
    route: "Nairobi → Mombasa → Hamburg",
    origin: "Nairobi",
    port: "Mombasa",
    customs: "Hamburg",
    destination: "Berlin",
    status: "Customs Hold",
    eta: "Jun 28, 2026",
    carrier: "MSC",
    currentStep: "customs",
  },
  {
    id: "SHP-1956",
    route: "Lagos → Tema → Antwerp",
    origin: "Lagos",
    port: "Tema",
    customs: "Antwerp",
    destination: "Brussels",
    status: "Delivered",
    eta: "Jun 12, 2026",
    carrier: "CMA CGM",
    currentStep: "destination",
  },
  {
    id: "SHP-4201",
    route: "Cape Town → Durban → Singapore",
    origin: "Cape Town",
    port: "Durban",
    customs: "Singapore",
    destination: "Jakarta",
    status: "In Transit",
    eta: "Jul 03, 2026",
    carrier: "Evergreen",
    currentStep: "port",
  },
  {
    id: "SHP-3389",
    route: "Casablanca → Algeciras → Felixstowe",
    origin: "Casablanca",
    port: "Algeciras",
    customs: "Felixstowe",
    destination: "London",
    status: "Customs Hold",
    eta: "Jun 30, 2026",
    carrier: "Hapag-Lloyd",
    currentStep: "customs",
  },
];

export const routeSteps: { key: RouteStep; label: string }[] = [
  { key: "origin", label: "Origin" },
  { key: "port", label: "Port" },
  { key: "customs", label: "Customs" },
  { key: "destination", label: "Destination" },
];

export function getTradeMetrics(data: Shipment[]) {
  const active = data.length;
  const inTransit = data.filter((s) => s.status === "In Transit").length;
  const delayed = data.filter((s) => s.status === "Customs Hold").length;
  const avgEta = "18.4 days";

  return { active, inTransit, delayed, avgEta };
}
