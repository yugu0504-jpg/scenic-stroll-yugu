import type { StyleSpecification } from 'maplibre-gl';

// Lands Department Map API via CSDI: Topographic Map (zoom 10–20) + English labels, WGS84 XYZ PNG.
// New domain — mapapi.geodata.gov.hk stops on 15 March 2027. Free, no key; avoid bursts of requests.
// Terms ask for the Lands Department logo on the map face as well as the credit below. TODO: add the logo.
const LANDSD = 'https://mapapi.hkmapservice.gov.hk/gs/api/v1.0.0/xyz';

export const MAP_STYLE: StyleSpecification = {
  version: 8,
  sources: {
    base: {
      type: 'raster',
      tiles: [`${LANDSD}/basemap/WGS84/{z}/{x}/{y}.png`],
      tileSize: 256,
      minzoom: 10,
      maxzoom: 20,
      attribution:
        '<a href="https://portal.csdi.gov.hk/csdi-webpage/apidoc/TopographicMapAPI" target="_blank" rel="noopener">Map from Lands Department</a>',
    },
    label: {
      type: 'raster',
      tiles: [`${LANDSD}/label/hk/en/WGS84/{z}/{x}/{y}.png`],
      tileSize: 256,
      minzoom: 10,
      maxzoom: 20,
    },
  },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': '#eef0ea' } },
    { id: 'base', type: 'raster', source: 'base' },
    { id: 'label', type: 'raster', source: 'label' },
  ],
};
