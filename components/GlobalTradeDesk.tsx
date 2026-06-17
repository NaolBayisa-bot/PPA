"use client";

import { useState } from "react";
import {
  getTradeMetrics,
  routeSteps,
  shipments,
  type RouteStep,
  type Shipment,
  type ShipmentStatus,
} from "@/lib/trade-data";

function statusBadgeClass(status: ShipmentStatus): string {
  switch (status) {
    case "In Transit":
      return "bg-cyber-blue/20 text-cyber-blue";
    case "Customs Hold":
      return "bg-trade-brass/20 text-trade-brass";
    case "Delivered":
      return "bg-emerald-500/20 text-emerald-400";
  }
}

function stepIndex(step: RouteStep): number {
  return routeSteps.findIndex((s) => s.key === step);
}

export default function GlobalTradeDesk() {
  const [selected, setSelected] = useState<Shipment>(shipments[0]);
  const metrics = getTradeMetrics(shipments);
  const activeStepIndex = stepIndex(selected.currentStep);

  return (
    <section
      id="trade-desk"
      className="border-t border-white/5 bg-deep-slate/30 px-6 py-20"
      aria-labelledby="trade-desk-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="trade-desk-heading"
              className="font-mono text-xs uppercase tracking-widest text-trade-brass"
            >
              Global Trade Desk
            </h2>
            <p className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
              Supply Chain Overview
            </p>
          </div>
          <span className="rounded-full border border-trade-brass/30 bg-trade-brass/10 px-3 py-1 font-mono text-xs text-trade-brass">
            Live Mock
          </span>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Active Shipments", value: metrics.active },
            { label: "In Transit", value: metrics.inTransit },
            { label: "Delayed", value: metrics.delayed },
            { label: "Avg ETA", value: metrics.avgEta },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/5 bg-deep-slate p-4"
            >
              <p className="text-xs text-muted">{metric.label}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-foreground">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-white/5 bg-deep-slate p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">
            Route Timeline — {selected.id}
          </p>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {routeSteps.map((step, index) => {
              const isActive = index <= activeStepIndex;
              const isCurrent = index === activeStepIndex;

              return (
                <div key={step.key} className="flex flex-1 items-center gap-2">
                  <div className="flex flex-col items-center gap-2 sm:flex-1">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs ${
                        isCurrent
                          ? "border-cyber-blue bg-cyber-blue text-white"
                          : isActive
                            ? "border-cyber-blue bg-cyber-blue/20 text-cyber-blue"
                            : "border-white/10 text-muted"
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={`text-center text-xs ${isActive ? "text-foreground" : "text-muted"}`}
                    >
                      {step.label}
                    </span>
                    <span className="text-center font-mono text-[10px] text-muted">
                      {
                        selected[
                          step.key === "origin"
                            ? "origin"
                            : step.key === "port"
                              ? "port"
                              : step.key === "customs"
                                ? "customs"
                                : "destination"
                        ]
                      }
                    </span>
                  </div>
                  {index < routeSteps.length - 1 && (
                    <div
                      className={`hidden h-0.5 flex-1 sm:block ${index < activeStepIndex ? "bg-cyber-blue" : "bg-white/10"}`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-white/5 bg-deep-slate">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 font-mono text-xs uppercase tracking-wider text-muted">
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Route</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">ETA</th>
                <th className="px-4 py-3">Carrier</th>
              </tr>
            </thead>
            <tbody>
              {shipments.map((shipment) => (
                <tr
                  key={shipment.id}
                  onClick={() => setSelected(shipment)}
                  className={`cursor-pointer border-b border-white/5 transition-colors hover:bg-white/5 ${
                    selected.id === shipment.id ? "bg-cyber-blue/10" : ""
                  } ${shipment.status === "In Transit" ? "animate-pulse-subtle" : ""}`}
                >
                  <td className="px-4 py-3 font-mono text-cyber-blue">
                    {shipment.id}
                  </td>
                  <td className="px-4 py-3 text-foreground">{shipment.route}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2 py-0.5 font-mono text-xs ${statusBadgeClass(shipment.status)}`}
                    >
                      {shipment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-muted">
                    {shipment.eta}
                  </td>
                  <td className="px-4 py-3 text-muted">{shipment.carrier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
