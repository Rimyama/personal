"use client";

import { useState } from 'react';
import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';

type LatLng = {
  lat: number;
  lng: number;
};

const TOKYO_STATION: LatLng = {
  lat: 35.681236,
  lng: 139.767125,
};

const containerStyle = {
  width: '100%',
  height: '100%',
};

export default function Map() {
  // マーカーの位置を状態で管理します
  const [markers, setMarkers] = useState<LatLng[]>([TOKYO_STATION]);

  // 環境変数からAPIキーを読み込む
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? '';

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  // 地図上をクリックした位置に新しいマーカーを追加します
  const handleMapClick = (event: any) => {
    if (!event?.latLng) return;
    const newMarker: LatLng = {
      lat: event.latLng.lat(),
      lng: event.latLng.lng(),
    };

    setMarkers((current) => [...current, newMarker]);
  };

  if (loadError) {
    return (
      <div style={{ padding: '1rem', color: '#b00020' }}>
        地図の読み込み中にエラーが発生しました。
      </div>
    );
  }

  if (!isLoaded) {
    return <div style={{ padding: '1rem' }}>地図を読み込んでいます...</div>;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={TOKYO_STATION}
      zoom={14}
      onClick={handleMapClick}
      options={{
        fullscreenControl: false,
        streetViewControl: false,
        mapTypeControl: false,
      }}
    >
      {markers.map((position, index) => (
        <Marker key={`${position.lat}-${position.lng}-${index}`} position={position} />
      ))}
    </GoogleMap>
  );
}
