/* ============================================================================
 * SafeWay — Corridor Risk Dataset
 * ----------------------------------------------------------------------------
 * Climate-driven landslide and flash-flood risk scores for Nepal's highways.
 * Every risk score is expressed on a 0–100 scale:
 *     0  = clear passage
 *    35  = low / acceptable
 *    60  = elevated, proceed with caution
 *   100  = severe, corridor may become impassable
 *
 * normalRisk   → dry-season baseline exposure (residual slope instability,
 *                winter rockfall, unlit gorges)
 * monsoonRisk  → exposure during a heavy monsoon burst (saturated slopes,
 *                debris flows, river-gorge flash floods)
 * rainfallMm   → forecast rainfall over the corridor segment (mm / 24h)
 * hazardPoint  → [lat, lng] of the dominant climate hazard hotspot
 * path         → simplified polyline geometry used for map rendering
 * ==========================================================================*/

const CORRIDORS = [
  {
    id: "ktm-pkr",
    name: "Kathmandu → Pokhara",
    from: { name: "Kathmandu", latlng: [27.7172, 85.324] },
    to: { name: "Pokhara", latlng: [28.2096, 83.9856] },
    routes: [
      {
        id: "ktm-pkr-prithvi",
        name: "Prithvi Highway (Direct via Mugling–Kurintar)",
        tag: "FASTEST",
        normalRisk: 38,
        monsoonRisk: 89,
        rainfallMm: 118,
        hazardPoint: [27.8562, 84.5612],
        hazardName: "Kurintar–Mugling Landslide Zone",
        hazardNote:
          "Steep saturated slope above the Trishuli river gully. Debris flows cross the carriageway within minutes of intense rainfall.",
        distanceKm: 204,
        driveMin: 340,
        path: [
          [27.7172, 85.324],
          [27.742, 85.245],
          [27.766, 85.16],
          [27.788, 85.07],
          [27.812, 84.969],
          [27.838, 84.86],
          [27.8647, 84.704],
          [27.875, 84.63],
          [27.8562, 84.5612],
          [27.88, 84.45],
          [27.915, 84.335],
          [27.975, 84.21],
          [28.06, 84.11],
          [28.135, 84.05],
          [28.2096, 83.9856],
        ],
      },
      {
        id: "ktm-pkr-ridge",
        name: "Safe Ridge Corridor (Malekhu → Dhading → Gorkha → Damauli)",
        tag: "SAFEWAY RECOMMENDED",
        normalRisk: 22,
        monsoonRisk: 31,
        rainfallMm: 42,
        hazardPoint: null,
        hazardName: null,
        hazardNote: null,
        distanceKm: 268,
        driveMin: 420,
        path: [
          [27.7172, 85.324],
          [27.755, 85.23],
          [27.805, 85.1],
          [27.8736, 84.8989],
          [27.93, 84.78],
          [28.0014, 84.6332],
          [27.94, 84.56],
          [27.82, 84.52],
          [27.7, 84.505],
          [27.6116, 84.497],
          [27.7, 84.35],
          [27.84, 84.23],
          [27.95, 84.13],
          [28.08, 84.06],
          [28.2096, 83.9856],
        ],
      },
    ],
  },

  {
    id: "ktm-bwa",
    name: "Kathmandu → Narayangadh / Chitwan",
    from: { name: "Kathmandu", latlng: [27.7172, 85.324] },
    to: { name: "Narayangadh", latlng: [27.7009, 84.506] },
    routes: [
      {
        id: "ktm-bwa-gorge",
        name: "Mugling–Narayangadh River Gorge Highway",
        tag: "FASTEST",
        normalRisk: 44,
        monsoonRisk: 92,
        rainfallMm: 134,
        hazardPoint: [27.795, 84.482],
        hazardName: "Narayangadh River Gorge Flash-Flood Reach",
        hazardNote:
          "Narrow gorge channel with 134 mm of forecast rain. Water rises faster than vehicles can clear the section.",
        distanceKm: 148,
        driveMin: 240,
        path: [
          [27.7172, 85.324],
          [27.766, 85.16],
          [27.812, 84.969],
          [27.8647, 84.704],
          [27.83, 84.62],
          [27.795, 84.56],
          [27.795, 84.482],
          [27.745, 84.475],
          [27.7009, 84.506],
          [27.685, 84.47],
          [27.6766, 84.435],
        ],
      },
      {
        id: "ktm-bwa-safeway",
        name: "SafeWay Corridor (Kanti Lokpath → Hetauda → Chitwan)",
        tag: "SAFEWAY RECOMMENDED",
        normalRisk: 26,
        monsoonRisk: 36,
        rainfallMm: 48,
        hazardPoint: null,
        hazardName: null,
        hazardNote: null,
        distanceKm: 196,
        driveMin: 305,
        path: [
          [27.7172, 85.324],
          [27.69, 85.27],
          [27.55, 85.2],
          [27.35, 85.12],
          [27.2, 85.06],
          [27.072, 85.028],
          [27.15, 84.85],
          [27.3, 84.7],
          [27.45, 84.56],
          [27.57, 84.47],
          [27.6766, 84.435],
        ],
      },
    ],
  },
];

/* Expose the dataset on `window` as well as as a global `const`,
 * so index.html can consume it no matter how the script is loaded. */
if (typeof window !== "undefined") {
  window.CORRIDORS = CORRIDORS;
}
