import { useSearchParams } from "react-router-dom";

export function useUrlPosition() {
  const [searchParams] = useSearchParams();
  const defaultMapPosition = { lat: 40, lng: 0 };
  const lat = Number(searchParams.get("lat")) || defaultMapPosition.lat;
  const lng = Number(searchParams.get("lng")) || defaultMapPosition.lng;
  return [lat, lng];
}
