"use client"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Box, Typography, Button } from "@mui/material";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapOutlined } from "@mui/icons-material";

// Fix default marker icon issue with Leaflet + Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function PositionPage() {
  const router = useRouter();
  const [position, setPosition] = useState({ lat: 34.0310151, lng: -5.0533734 }); // default coordinates
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      (err) => {
        setError("Unable to retrieve your location");
        console.error(err);
      }
    );
  }, []);

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        <MapOutlined sx={{ mr: 1 }} />
        Your Current Position
      </Typography>

      {error && <Typography color="error">{error}</Typography>}

      <Box sx={{ height: "400px", width: "100%", mb: 2 }}>
        <MapContainer center={[position.lat, position.lng]} zoom={13} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[position.lat, position.lng]}>
            <Popup>
              You are here: <br /> Latitude: {position.lat} <br /> Longitude: {position.lng}
            </Popup>
          </Marker>
        </MapContainer>
      </Box>

      <Typography>Latitude: {position.lat}</Typography>
      <Typography>Longitude: {position.lng}</Typography>

      <Button 
        variant="contained" 
        sx={{ mt: 2 }}
        onClick={() => router.push("/frontend/user-space")}
      >
        Back to Home
      </Button>
    </Box>
  );
}
