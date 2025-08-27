import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import io from "socket.io-client";
import "mapbox-gl/dist/mapbox-gl.css";
import DroneCounter from "./DroneCounter";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function Map({ drones, selectedDrone, setSelectedDrone }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({}); 
  console.log(drones, "drones");
  const redDronesCount = Object.values(drones).filter(
    (drone) => !drone.properties.registration.startsWith("SD-B")
  ).length;
  useEffect(() => {
    if (mapRef.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [35.91, 31.95],
      zoom: 7,
    });

    mapRef.current = map;
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    Object.values(drones)?.forEach((drone) => {
      if (!drone.geometry?.coordinates) return;

      const pathId = `drone-path-${drone.properties.registration}`;
      const pathData = {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: drone.geometry.coordinates,
        },
      };
      if (map.getSource(pathId)) {
        map.getSource(pathId).setData(pathData);
      } else if (drone.geometry.coordinates.length > 1) {
        map.addSource(pathId, { type: "geojson", data: pathData });
        map.addLayer({
          id: pathId,
          type: "line",
          source: pathId,
          paint: { "line-color": "red", "line-width": 3 },
        });
      }

      const [lng, lat] = drone.geometry.coordinates;
      if (markersRef.current[drone.properties.registration]) {
        markersRef.current[drone.properties.registration].setLngLat({
          lng,
          lat,
        });
      } else {
        const el = document.createElement("div");
        el.className = "drone-marker";
        el.style.width = "30px";
        el.style.height = "30px";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.justifyContent = "center";
        el.style.borderRadius = "50%";
        el.style.cursor = "pointer";

        el.style.background = drone.properties.registration.startsWith("SD-B")
          ? "green"
          : "red";

        el.style.border =
          selectedDrone === drone.properties.registration
            ? "3px solid yellow"
            : "2px solid white";

        const img = document.createElement("img");
        img.src = "./Icon/drone.svg";
        img.style.width = "22px";
        img.style.height = "22px";
        img.style.transform = `rotate(${drone.properties.yaw}deg)`; 
        img.style.transition = "transform 0.2s linear";

        el.appendChild(img);

        el.style.borderRadius = "50%";
        el.style.transform = `rotate(${drone.properties.yaw}deg)`;
        el.style.border =
          selectedDrone === drone.properties.registration
            ? "3px solid yellow"
            : "2px solid white";

        el.addEventListener("click", () => setSelectedDrone(drone));

        const marker = new mapboxgl.Marker(el)
          .setLngLat({ lng, lat })
          .setPopup(
            new mapboxgl.Popup().setHTML(
              `<b>${drone.properties.registration}</b><br/>Altitude: ${
                drone.properties.altitude
              }<br/>Flight Time: ${200}s`
            )
          )
          .addTo(map);

        markersRef.current[drone.properties.registration] = marker;
      }
    });
  }, [drones, selectedDrone]);

  useEffect(() => {
    if (!selectedDrone || !mapRef.current) return;
    // console.log("selectedDrone", selectedDrone);

    const [lng, lat] = selectedDrone?.geometry?.coordinates;
    mapRef.current.flyTo({
      center: [lng, lat],
      zoom: 14,
      speed: 1.2, // smooth animation
    });
  }, [selectedDrone]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100vh",
      }}
    >
      <DroneCounter redDronesCount={redDronesCount} />
    </div>
  );
}
