"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, MapPin, Plus, RefreshCw } from "lucide-react";
import { ObjectiveForm } from "@/components/ObjectiveForm";
import { StatusBadge } from "@/components/StatusBadge";
import {
  createPendingObjective,
  fetchApprovedObjectives,
  getCurrentProfile
} from "@/lib/objective-actions";
import { bucharestCenter } from "@/lib/seed";
import type { HeritageObjective, ObjectiveFormValues, Profile } from "@/lib/types";

type GoogleCoordinates = {
  lat: number;
  lng: number;
};

type GoogleLatLng = {
  lat: () => number;
  lng: () => number;
};

type GoogleMapMouseEvent = {
  latLng?: GoogleLatLng;
};

type GoogleMap = {
  addListener: (eventName: "click", handler: (event: GoogleMapMouseEvent) => void) => void;
  panTo: (coordinates: GoogleCoordinates) => void;
};

type GoogleMarker = {
  addListener: (eventName: "click", handler: () => void) => void;
  setMap: (map: GoogleMap | null) => void;
};

type GoogleMapsNamespace = {
  Map: new (
    element: HTMLElement,
    options: {
      center: GoogleCoordinates;
      zoom: number;
      mapTypeControl: boolean;
      streetViewControl: boolean;
      fullscreenControl: boolean;
    }
  ) => GoogleMap;
  Marker: new (options: { position: GoogleCoordinates; map: GoogleMap; title: string }) => GoogleMarker;
};

type GoogleWindow = Window & {
  google?: {
    maps: GoogleMapsNamespace;
  };
};

function getGoogleMaps() {
  return (window as GoogleWindow).google?.maps;
}

function loadGoogleMaps(apiKey: string): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.resolve();
  }

  if (getGoogleMaps()) {
    return Promise.resolve();
  }

  const existing = document.getElementById("google-maps-script");
  if (existing) {
    return new Promise((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Google Maps nu s-a putut incarca.")), {
        once: true
      });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.id = "google-maps-script";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("Google Maps nu s-a putut incarca.")), { once: true });
    document.head.appendChild(script);
  });
}

export function HeritageMap() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<GoogleMap | null>(null);
  const markers = useRef<GoogleMarker[]>([]);
  const [objectives, setObjectives] = useState<HeritageObjective[]>([]);
  const [selected, setSelected] = useState<HeritageObjective | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [draftCoords, setDraftCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [mapReady, setMapReady] = useState(false);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const approved = useMemo(() => objectives.filter((objective) => objective.status === "approved"), [objectives]);

  const reload = async () => {
    const [nextObjectives, nextProfile] = await Promise.all([fetchApprovedObjectives(), getCurrentProfile()]);
    setObjectives(nextObjectives);
    setProfile(nextProfile);
    setSelected(nextObjectives[0] ?? null);
  };

  useEffect(() => {
    void reload();
  }, []);

  useEffect(() => {
    if (!apiKey || !mapRef.current) {
      return;
    }

    let cancelled = false;
    setMapReady(false);

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled || !mapRef.current) {
          return;
        }

        const maps = getGoogleMaps();
        if (!maps) {
          throw new Error("Google Maps nu este disponibil dupa incarcare.");
        }

        mapInstance.current = new maps.Map(mapRef.current, {
          center: bucharestCenter,
          zoom: 15,
          mapTypeControl: false,
          streetViewControl: true,
          fullscreenControl: true
        });
        setMapReady(true);

        mapInstance.current.addListener("click", (event) => {
          if (!profile || !event.latLng) {
            return;
          }

          setDraftCoords({
            latitude: Number(event.latLng.lat().toFixed(6)),
            longitude: Number(event.latLng.lng().toFixed(6))
          });
          setShowForm(true);
        });
      })
      .catch((error: Error) => setMapError(error.message));

    return () => {
      cancelled = true;
    };
  }, [apiKey, profile]);

  useEffect(() => {
    const maps = getGoogleMaps();
    const map = mapInstance.current;
    if (!mapReady || !maps || !map) {
      return;
    }

    markers.current.forEach((marker) => marker.setMap(null));
    markers.current = approved.map((objective) => {
      const marker = new maps.Marker({
        position: { lat: objective.latitude, lng: objective.longitude },
        map,
        title: objective.title
      });

      marker.addListener("click", () => {
        setSelected(objective);
        map.panTo({ lat: objective.latitude, lng: objective.longitude });
      });

      return marker;
    });
  }, [approved, mapReady]);

  const submitObjective = async (values: ObjectiveFormValues, files: File[]) => {
    await createPendingObjective(values, files);
    setMessage("Pinul a fost trimis. Un administrator il va verifica inainte de publicare.");
    setShowForm(false);
    await reload();
  };

  return (
    <div className="map-shell">
      <div className="map-toolbar">
        <div>
          <h3>Harta obiectivelor aprobate</h3>
          <p className="meta">{approved.length} obiective in centrul Bucurestiului</p>
        </div>
        <div className="actions">
          <button className="button secondary small" type="button" onClick={() => void reload()}>
            <RefreshCw size={16} /> Actualizeaza
          </button>
          {profile ? (
            <button
              className="button small"
              type="button"
              onClick={() => {
                setDraftCoords({ latitude: bucharestCenter.lat, longitude: bucharestCenter.lng });
                setShowForm((current) => !current);
              }}
            >
              <Plus size={16} /> Pin nou
            </button>
          ) : (
            <Link className="button small" href="/autentificare">
              Login pentru pin
            </Link>
          )}
        </div>
      </div>

      {apiKey && !mapError ? (
        <div ref={mapRef} className="map-canvas" aria-label="Google Maps cu obiective de patrimoniu" />
      ) : (
        <div className="map-fallback">
          <div>
            <MapPin size={38} />
            <h3>Harta Google Maps se activeaza dupa configurarea cheii API</h3>
            <p>
              Pana atunci, obiectivele seed sunt disponibile in lista de mai jos. Seteaza
              `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local`.
            </p>
            {mapError ? <p className="meta">{mapError}</p> : null}
          </div>
        </div>
      )}

      <div className="objective-list">
        {message ? <div className="notice">{message}</div> : null}
        {showForm ? (
          <div className="card">
            <div className="card-body">
              <h3>Adauga un obiectiv nou</h3>
              <p className="meta">
                Selecteaza coordonatele din harta sau ajusteaza manual campurile de latitudine/longitudine.
              </p>
              <ObjectiveForm
                key={`${draftCoords?.latitude ?? "default"}-${draftCoords?.longitude ?? "default"}`}
                initialCoordinates={draftCoords ?? undefined}
                onSubmit={submitObjective}
              />
            </div>
          </div>
        ) : null}

        {selected ? (
          <div className="objective-row">
            <div>
              <h3>{selected.title}</h3>
              <p className="meta">
                {selected.category} | {selected.address}
              </p>
              <p>{selected.description}</p>
            </div>
            <Link className="button secondary small" href={`/obiective?id=${encodeURIComponent(selected.id)}`}>
              <ExternalLink size={15} /> Detalii
            </Link>
          </div>
        ) : null}

        {approved.map((objective) => (
          <button
            className="objective-row"
            key={objective.id}
            type="button"
            onClick={() => {
              setSelected(objective);
              mapInstance.current?.panTo({ lat: objective.latitude, lng: objective.longitude });
            }}
          >
            <span>
              <strong>{objective.title}</strong>
              <br />
              <span className="meta">{objective.address}</span>
            </span>
            <StatusBadge status={objective.status} />
          </button>
        ))}
      </div>
    </div>
  );
}
