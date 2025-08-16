'use client';

import dynamic from "next/dynamic";

// Dynamically import LeafletMap to avoid SSR issues with Leaflet
const Map = dynamic(() => import('./justleafletmap'), {
  ssr: false,
});

export default function JustLeafletMapWrapper({
  coords,
}: {
  coords: { lat: number; lng: number };
}) {
  return <Map coords={coords}/>;
}