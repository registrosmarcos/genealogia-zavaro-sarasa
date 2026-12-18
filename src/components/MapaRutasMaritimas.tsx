import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Ship,
  Play,
  Square,
  Compass,
  MapPin,
  User,
  ZoomIn,
  Landmark,
  Anchor,
  Plane,
  RotateCcw,
} from 'lucide-react';
import {
  CONFIG_MAPA_ANTIGUO,
  PUERTOS_CARTOGRAFICOS,
  RUTAS_CARTOGRAFICAS,
} from '../data/rutasCartograficas';
import type {
  PuertoCartografico,
  RutaCartografica,
  TipoPuerto,
} from '../data/rutasCartograficas';
import { BARCOS_MIGRATORIOS, PERSONAS } from '../data/genealogia';
import type { Persona } from '../data/genealogia';
import type { LightboxItem } from './LightboxModal';

interface MapaRutasMaritimasProps {
  onSelectPersona?: (persona: Persona) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
  onIrAContexto?: (contextoId?: string) => void;
  rutaObjetivo?: string | null;
  onConsumedRutaObjetivo?: () => void;
}

type ModoFiltro = 'vapores' | 'todas' | string; // string = ruta.id

const ETIQUETA_TIPO_PUERTO: Record<TipoPuerto, string> = {
  origen: 'Origen familiar',
  embarque: 'Puerto de embarque',
  escala: 'Escala atlántica',
  arribo: 'Puerto de arribo',
  destino: 'Convergencia familiar',
  retorno: 'Destino de retorno',
};

function crearIconoPuerto(puerto: PuertoCartografico, seleccionado: boolean): L.DivIcon {
  const escala = seleccionado ? 1.2 : 1;

  if (puerto.tipo === 'destino') {
    const size = Math.round(30 * escala);
    return L.divIcon({
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<svg width="${size}" height="${size}" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(31,36,33,0.35));">
        <circle cx="16" cy="16" r="13.5" fill="#F7F4EE" fill-opacity="0.92" stroke="#0F5F63" stroke-width="2.5"/>
        <circle cx="16" cy="16" r="8.5" fill="#0F5F63" stroke="#F7F4EE" stroke-width="1.5"/>
        <circle cx="16" cy="16" r="3" fill="#F7F4EE"/>
      </svg>`,
    });
  }

  if (puerto.tipo === 'embarque') {
    const size = Math.round(24 * escala);
    return L.divIcon({
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<svg width="${size}" height="${size}" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 1px 3px rgba(31,36,33,0.35));">
        <circle cx="13" cy="13" r="11" fill="${seleccionado ? '#0F5F63' : '#FCFBF8'}" stroke="#0F5F63" stroke-width="2"/>
        <g stroke="${seleccionado ? '#F7F4EE' : '#0F5F63'}" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="13" cy="7.5" r="1.5"/>
          <path d="M13 9v9"/>
          <path d="M9.5 11.5h7"/>
          <path d="M8 15c0 2.8 2.2 4.5 5 4.5s5-1.7 5-4.5"/>
        </g>
      </svg>`,
    });
  }

  if (puerto.tipo === 'arribo') {
    const size = Math.round(22 * escala);
    return L.divIcon({
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 1px 3px rgba(31,36,33,0.3));">
        <circle cx="12" cy="12" r="9.5" fill="${seleccionado ? '#0F5F63' : '#F7F4EE'}" stroke="#0F5F63" stroke-width="2.2"/>
        <polygon points="12,6.5 16.5,12 12,17.5 7.5,12" fill="${seleccionado ? '#F7F4EE' : '#0F5F63'}"/>
      </svg>`,
    });
  }

  if (puerto.tipo === 'retorno') {
    const size = Math.round(22 * escala);
    return L.divIcon({
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 1px 3px rgba(31,36,33,0.3));">
        <circle cx="12" cy="12" r="9.5" fill="${seleccionado ? '#0B7A75' : '#F7F4EE'}" stroke="#0B7A75" stroke-width="2"/>
        <path d="M8 12h7.5M12.5 8.5L16 12l-3.5 3.5" stroke="${seleccionado ? '#F7F4EE' : '#0B7A75'}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    });
  }

  // origen o escala
  const size = Math.round(16 * escala);
  const fill = puerto.tipo === 'escala' ? '#8C7355' : '#8A6724';
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<svg width="${size}" height="${size}" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 1px 2px rgba(31,36,33,0.3));">
      <circle cx="9" cy="9" r="7" fill="${seleccionado ? '#0F5F63' : fill}" stroke="#FCFBF8" stroke-width="2.2"/>
    </svg>`,
  });
}

function crearIconoVehiculo(esAereo: boolean, anguloGrados: number, color: string): L.DivIcon {
  const size = 34;
  if (esAereo) {
    return L.divIcon({
      className: '',
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
      html: `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;transform:rotate(${anguloGrados}deg);">
        <svg width="26" height="26" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(31,36,33,0.45));">
          <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" fill="${color}" stroke="#FCFBF8" stroke-width="1"/>
        </svg>
      </div>`,
    });
  }

  // Vapor / barco SVG apuntando hacia la derecha (0° = Este; rotamos según rumbo)
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;transform:rotate(${anguloGrados}deg);">
      <svg width="28" height="28" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(31,36,33,0.45));">
        <path d="M4 17h21l4-4-2-1H18v-3h-4v3H7l-3 5z" fill="${color}" stroke="#FCFBF8" stroke-width="1.3" stroke-linejoin="round"/>
        <rect x="12" y="7" width="3.5" height="4.5" rx="0.5" fill="#1F2421" stroke="#FCFBF8" stroke-width="0.9"/>
        <path d="M5 19.5c2.5 1.5 17 1.5 21.5 0l-2 3.5H7.5L5 19.5z" fill="#1F2421" stroke="#FCFBF8" stroke-width="1"/>
      </svg>
    </div>`,
  });
}

function interpolarCurvaAerea(puntos: [number, number][]): [number, number][] {
  if (puntos.length < 3) return puntos;
  const resultado: [number, number][] = [];
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[Math.max(0, i - 1)];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[Math.min(puntos.length - 1, i + 2)];
    const pasos = 10;
    for (let s = 0; s < pasos; s++) {
      const t = s / pasos;
      const t2 = t * t;
      const t3 = t2 * t;
      const lat =
        0.5 *
        (2 * p1[0] +
          (-p0[0] + p2[0]) * t +
          (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
          (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const lng =
        0.5 *
        (2 * p1[1] +
          (-p0[1] + p2[1]) * t +
          (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
          (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      resultado.push([lat, lng]);
    }
  }
  resultado.push(puntos[puntos.length - 1]);
  return resultado;
}

export function MapaRutasMaritimas({
  onSelectPersona,
  onOpenLightbox,
  onIrAContexto,
  rutaObjetivo,
  onConsumedRutaObjetivo,
}: MapaRutasMaritimasProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const rutasLayerRef = useRef<L.LayerGroup | null>(null);
  const puertosLayerRef = useRef<L.LayerGroup | null>(null);
  const animMarkerRef = useRef<L.Marker | null>(null);
  const rafRef = useRef<number | null>(null);

  const [modoFiltro, setModoFiltro] = useState<ModoFiltro>('vapores');
  const [mostrarTempranas, setMostrarTempranas] = useState(false);
  const [mostrarDiaspora, setMostrarDiaspora] = useState(false);
  const [mostrarRetorno, setMostrarRetorno] = useState(false);

  const [seleccion, setSeleccion] = useState<
    | { tipo: 'puerto'; puerto: PuertoCartografico }
    | { tipo: 'ruta'; ruta: RutaCartografica }
  >({
    tipo: 'puerto',
    puerto:
      PUERTOS_CARTOGRAFICOS.find((p) => p.id === 'puerto-mar-del-plata') ||
      PUERTOS_CARTOGRAFICOS[0],
  });

  const [animandoRutaId, setAnimandoRutaId] = useState<string | null>(null);

  const vapores = useMemo(
    () => RUTAS_CARTOGRAFICAS.filter((r) => r.categoria === 'vapor'),
    []
  );

  const rutasVisibles = useMemo(() => {
    if (modoFiltro === 'todas') {
      return RUTAS_CARTOGRAFICAS;
    }
    if (modoFiltro === 'vapores') {
      return RUTAS_CARTOGRAFICAS.filter((r) => {
        if (r.categoria === 'vapor') return true;
        if (r.categoria === 'temprana' && mostrarTempranas) return true;
        if (r.categoria === 'historica' && mostrarDiaspora) return true;
        if (r.categoria === 'retorno' && mostrarRetorno) return true;
        return false;
      });
    }
    // Ruta individual seleccionada
    const unica = RUTAS_CARTOGRAFICAS.find((r) => r.id === modoFiltro);
    return unica ? [unica] : vapores;
  }, [modoFiltro, mostrarTempranas, mostrarDiaspora, mostrarRetorno, vapores]);

  const puertosVisibles = useMemo(() => {
    if (modoFiltro === 'todas') return PUERTOS_CARTOGRAFICOS;
    const ids = new Set<string>();
    rutasVisibles.forEach((r) => r.puertosIds.forEach((pid) => ids.add(pid)));
    return PUERTOS_CARTOGRAFICOS.filter((p) => ids.has(p.id));
  }, [modoFiltro, rutasVisibles]);

  const detenerAnimacion = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (animMarkerRef.current) {
      animMarkerRef.current.remove();
      animMarkerRef.current = null;
    }
    setAnimandoRutaId(null);
  };

  const reproducirTravesia = (ruta: RutaCartografica) => {
    const map = mapRef.current;
    if (!map) return;

    detenerAnimacion();
    setSeleccion({ tipo: 'ruta', ruta });

    // Flatten all route points (with curve interpolation for aerial return)
    const puntos: [number, number][] = [];
    ruta.tramos.forEach((tramo) => {
      const pts =
        tramo.tipo === 'aereo' ? interpolarCurvaAerea(tramo.puntos) : tramo.puntos;
      pts.forEach((pt, i) => {
        if (i === 0 && puntos.length > 0) {
          const prev = puntos[puntos.length - 1];
          if (prev[0] === pt[0] && prev[1] === pt[1]) return;
        }
        puntos.push(pt);
      });
    });

    if (puntos.length < 2) return;

    const bounds = L.latLngBounds(puntos);
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: 6, animate: true });

    // Precompute cumulative distances in degrees (approximate visual length on Mercator)
    const distancias: number[] = [0];
    let totalDist = 0;
    for (let i = 1; i < puntos.length; i++) {
      const dLat = puntos[i][0] - puntos[i - 1][0];
      const dLng = puntos[i][1] - puntos[i - 1][1];
      totalDist += Math.hypot(dLat, dLng);
      distancias.push(totalDist);
    }
    if (totalDist <= 0) return;

    const esAereo = ruta.categoria === 'retorno';
    const duracionMs = esAereo ? 6500 : 8500;
    const inicio = performance.now();
    setAnimandoRutaId(ruta.id);

    const marker = L.marker(puntos[0], {
      icon: crearIconoVehiculo(esAereo, 0, ruta.color),
      interactive: false,
      zIndexOffset: 1000,
    }).addTo(map);
    animMarkerRef.current = marker;

    const step = (ahora: number) => {
      const progreso = Math.min(1, (ahora - inicio) / duracionMs);
      const distObjetivo = progreso * totalDist;

      let segIdx = 0;
      while (segIdx < distancias.length - 2 && distancias[segIdx + 1] < distObjetivo) {
        segIdx++;
      }

      const segLen = distancias[segIdx + 1] - distancias[segIdx] || 1;
      const frac = Math.min(1, Math.max(0, (distObjetivo - distancias[segIdx]) / segLen));
      const p1 = puntos[segIdx];
      const p2 = puntos[segIdx + 1];
      const lat = p1[0] + (p2[0] - p1[0]) * frac;
      const lng = p1[1] + (p2[1] - p1[1]) * frac;

      // Heading angle in screen coordinates (lng = +X, lat = -Y)
      const dx = p2[1] - p1[1];
      const dy = -(p2[0] - p1[0]);
      const anguloBase = (Math.atan2(dy, dx) * 180) / Math.PI;
      const angulo = esAereo ? anguloBase + 90 : anguloBase;

      marker.setLatLng([lat, lng]);
      marker.setIcon(crearIconoVehiculo(esAereo, angulo, ruta.color));

      if (progreso < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setAnimandoRutaId(null);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapRef.current) return;

    const map = L.map(container, {
      center: CONFIG_MAPA_ANTIGUO.centroInicial,
      zoom: CONFIG_MAPA_ANTIGUO.zoomInicial,
      minZoom: CONFIG_MAPA_ANTIGUO.zoomMinimo,
      maxZoom: CONFIG_MAPA_ANTIGUO.zoomMaximo,
      scrollWheelZoom: false,
      worldCopyJump: true,
    });

    L.tileLayer(CONFIG_MAPA_ANTIGUO.tileUrl, {
      attribution: CONFIG_MAPA_ANTIGUO.tileAttribution,
      maxZoom: CONFIG_MAPA_ANTIGUO.zoomMaximo,
    }).addTo(map);

    rutasLayerRef.current = L.layerGroup().addTo(map);
    puertosLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      detenerAnimacion();
      map.remove();
      mapRef.current = null;
      rutasLayerRef.current = null;
      puertosLayerRef.current = null;
    };
  }, []);

  // Activate a specific route when navigated from Timeline or another section
  useEffect(() => {
    if (!rutaObjetivo) return;
    const encontrada = RUTAS_CARTOGRAFICAS.find((r) => r.id === rutaObjetivo);
    if (!encontrada) {
      onConsumedRutaObjetivo?.();
      return;
    }
    setModoFiltro(encontrada.id);
    const timer = setTimeout(() => {
      reproducirTravesia(encontrada);
      onConsumedRutaObjetivo?.();
    }, 180);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rutaObjetivo]);

  // Redraw polylines and port markers when visible routes or selection change
  useEffect(() => {
    const map = mapRef.current;
    const rutasLayer = rutasLayerRef.current;
    const puertosLayer = puertosLayerRef.current;
    if (!map || !rutasLayer || !puertosLayer) return;

    rutasLayer.clearLayers();
    puertosLayer.clearLayers();

    rutasVisibles.forEach((ruta) => {
      const rutaSeleccionada =
        seleccion.tipo === 'ruta' && seleccion.ruta.id === ruta.id;

      ruta.tramos.forEach((tramo) => {
        const coords =
          tramo.tipo === 'aereo' ? interpolarCurvaAerea(tramo.puntos) : tramo.puntos;

        const isMaritimo = tramo.tipo === 'maritimo';
        const isTerrestre = tramo.tipo === 'terrestre';
        const isAereo = tramo.tipo === 'aereo';

        const poly = L.polyline(coords, {
          color: isAereo ? '#0B7A75' : ruta.color,
          weight: isTerrestre
            ? rutaSeleccionada
              ? 2.8
              : 2
            : rutaSeleccionada
              ? 4
              : 2.8,
          opacity: isTerrestre ? 0.6 : rutaSeleccionada ? 0.96 : 0.82,
          dashArray: isMaritimo ? '8 6' : isTerrestre ? '2 5' : '7 7',
          className: isMaritimo
            ? 'ruta-maritima-animada'
            : isAereo
              ? 'ruta-aerea-animada'
              : '',
        });

        poly.bindTooltip(
          `<strong>${ruta.nombre}</strong><br/><span style="color:#8C7355">${ruta.anio}</span>`,
          {
            sticky: true,
            direction: 'top',
            className: 'tooltip-nautico',
          }
        );

        poly.on('click', () => {
          setSeleccion({ tipo: 'ruta', ruta });
        });

        poly.addTo(rutasLayer);
      });
    });

    puertosVisibles.forEach((puerto) => {
      const puertoSeleccionado =
        seleccion.tipo === 'puerto' && seleccion.puerto.id === puerto.id;

      const marker = L.marker(puerto.coordenadas, {
        icon: crearIconoPuerto(puerto, puertoSeleccionado),
        zIndexOffset: puerto.tipo === 'destino' ? 500 : puertoSeleccionado ? 400 : 100,
      });

      marker.bindTooltip(
        `<strong>${puerto.nombre}</strong><br/><span style="color:#8C7355">${puerto.periodo}</span>`,
        {
          direction: 'top',
          offset: [0, -10],
          className: 'tooltip-nautico',
        }
      );

      marker.on('click', () => {
        setSeleccion({ tipo: 'puerto', puerto });
      });

      marker.addTo(puertosLayer);
    });
  }, [rutasVisibles, puertosVisibles, seleccion]);

  const seleccionarRutaIndividual = (ruta: RutaCartografica) => {
    setModoFiltro(ruta.id);
    reproducirTravesia(ruta);
  };

  const restablecerVista = () => {
    detenerAnimacion();
    setModoFiltro('vapores');
    setMostrarTempranas(false);
    setMostrarDiaspora(false);
    setMostrarRetorno(false);
    const map = mapRef.current;
    if (map) {
      map.setView(CONFIG_MAPA_ANTIGUO.centroInicial, CONFIG_MAPA_ANTIGUO.zoomInicial, {
        animate: true,
      });
    }
  };

  const rutaParaReproducir: RutaCartografica =
    seleccion.tipo === 'ruta'
      ? seleccion.ruta
      : rutasVisibles[0] || RUTAS_CARTOGRAFICAS[0];

  const abrirPersonaPorId = (id: string) => {
    if (!onSelectPersona) return;
    const found = PERSONAS.find((p) => p.id === id);
    if (found) onSelectPersona(found);
  };

  // Linked ships for the currently selected port or route
  const barcosDetalle = useMemo(() => {
    if (seleccion.tipo === 'puerto') {
      const ids = seleccion.puerto.barcosIds || [];
      return BARCOS_MIGRATORIOS.filter((b) => ids.includes(b.id));
    }
    if (seleccion.ruta.barcoId) {
      return BARCOS_MIGRATORIOS.filter((b) => b.id === seleccion.ruta.barcoId);
    }
    return [];
  }, [seleccion]);

  return (
    <div className="archivo-card rounded-xl overflow-hidden bg-[#FCFBF8] border border-[#D8CFC2] shadow-sm">
      {/* Top Filter & Playback Bar */}
      <div className="p-4 sm:p-5 border-b border-[#E4DDD1] bg-[#FAF7F0] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A6724] font-semibold">
              <Compass className="w-3.5 h-3.5 text-[#0F5F63]" />
              Carta náutica histórica · 15 puertos y 8 travesías
            </span>
            <h2 className="font-serif text-xl sm:text-2xl text-[#1F2421] mt-0.5">
              Rutas marítimas, éxodo y retorno (1492–2022)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {animandoRutaId ? (
              <button
                type="button"
                onClick={detenerAnimacion}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#8C5A3C] hover:bg-[#70462E] text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                Detener travesía
              </button>
            ) : (
              <button
                type="button"
                onClick={() => reproducirTravesia(rutaParaReproducir)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Reproducir travesía
              </button>
            )}
            <button
              type="button"
              onClick={restablecerVista}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[#D8CFC2] bg-[#FCFBF8] text-xs font-semibold text-[#1F2421]/80 hover:border-[#0F5F63] hover:text-[#0F5F63] transition-colors cursor-pointer"
              title="Restablecer encuadre inicial"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Centrar</span>
            </button>
          </div>
        </div>

        {/* Main route buttons: 4 vapores, Todas, + individual steamships */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              detenerAnimacion();
              setModoFiltro('vapores');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              modoFiltro === 'vapores'
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            Los 4 vapores
          </button>
          <button
            type="button"
            onClick={() => {
              detenerAnimacion();
              setModoFiltro('todas');
            }}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              modoFiltro === 'todas'
                ? 'bg-[#0F5F63] text-[#F7F4EE] border-[#0F5F63]'
                : 'bg-[#FCFBF8] text-[#1F2421]/80 border-[#D8CFC2] hover:border-[#0F5F63]'
            }`}
          >
            Todas las rutas ({RUTAS_CARTOGRAFICAS.length})
          </button>

          <span className="hidden sm:inline text-[#D8CFC2] mx-0.5">|</span>

          {vapores.map((v) => {
            const activo = modoFiltro === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => seleccionarRutaIndividual(v)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  activo
                    ? 'text-[#F7F4EE] border-transparent shadow-xs'
                    : 'bg-[#FCFBF8] text-[#1F2421]/85 border-[#D8CFC2] hover:border-[#0F5F63]'
                }`}
                style={activo ? { backgroundColor: v.color } : undefined}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: activo ? '#F7F4EE' : v.color }}
                />
                {v.etiquetaCorta}
              </button>
            );
          })}
        </div>

        {/* Discrete toggles for early voyages, 1492 diaspora, and 2000–2022 return */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
            Capas adicionales:
          </span>
          <button
            type="button"
            onClick={() => {
              if (modoFiltro !== 'vapores') setModoFiltro('vapores');
              setMostrarTempranas((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
              mostrarTempranas || modoFiltro === 'todas'
                ? 'bg-[#6E5D4F]/15 text-[#1F2421] border-[#6E5D4F]/50'
                : 'bg-[#FCFBF8] text-[#1F2421]/70 border-[#D8CFC2] hover:border-[#8C7355]'
            }`}
          >
            <Anchor className="w-3 h-3 text-[#6E5D4F]" />
            Travesías tempranas (1886–1897)
          </button>
          <button
            type="button"
            onClick={() => {
              if (modoFiltro !== 'vapores') setModoFiltro('vapores');
              setMostrarDiaspora((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
              mostrarDiaspora || modoFiltro === 'todas'
                ? 'bg-[#9E7B4F]/18 text-[#1F2421] border-[#9E7B4F]/60'
                : 'bg-[#FCFBF8] text-[#1F2421]/70 border-[#D8CFC2] hover:border-[#8C7355]'
            }`}
          >
            <Compass className="w-3 h-3 text-[#9E7B4F]" />
            Diáspora 1492
          </button>
          <button
            type="button"
            onClick={() => {
              if (modoFiltro !== 'vapores') setModoFiltro('vapores');
              setMostrarRetorno((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
              mostrarRetorno || modoFiltro === 'todas'
                ? 'bg-[#0B7A75]/15 text-[#0F5F63] border-[#0B7A75]/50'
                : 'bg-[#FCFBF8] text-[#1F2421]/70 border-[#D8CFC2] hover:border-[#0B7A75]'
            }`}
          >
            <Plane className="w-3 h-3 text-[#0B7A75]" />
            Retorno 2000–2022
          </button>
        </div>
      </div>

      {/* Map + Interactive Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
        {/* Nautical Map Container */}
        <div className="relative mapa-nautico border-b lg:border-b-0 lg:border-r border-[#D8CFC2] min-w-0">
          <div
            ref={mapContainerRef}
            className="w-full h-[380px] sm:h-[460px] lg:h-[540px]"
            aria-label="Mapa cartográfico interactivo de las travesías Zavaro – Sarasa"
          />

          {/* Discrete SVG Compass Rose (top-right, never covering bottom-right attribution) */}
          <div
            className="pointer-events-none absolute top-3 right-3 z-[400] opacity-75 hidden sm:block"
            aria-hidden="true"
          >
            <svg
              width="58"
              height="58"
              viewBox="0 0 64 64"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="#F7F4EE"
                fillOpacity="0.72"
                stroke="#8C7355"
                strokeWidth="1.2"
              />
              <circle
                cx="32"
                cy="32"
                r="21"
                fill="none"
                stroke="#8C7355"
                strokeWidth="0.6"
                strokeDasharray="2 2"
              />
              <polygon points="32,8 35.5,28 32,32 28.5,28" fill="#0F5F63" />
              <polygon points="32,56 35.5,36 32,32 28.5,36" fill="#8C7355" />
              <polygon points="56,32 36,35.5 32,32 36,28.5" fill="#8C7355" />
              <polygon points="8,32 28,35.5 32,32 28,28.5" fill="#8C7355" />
              <circle cx="32" cy="32" r="2.5" fill="#FCFBF8" stroke="#0F5F63" strokeWidth="1" />
              <text
                x="32"
                y="7"
                textAnchor="middle"
                fontSize="6.5"
                fontWeight="700"
                fill="#0F5F63"
                fontFamily="serif"
              >
                N
              </text>
            </svg>
          </div>

          {/* Active Animation Pill */}
          {animandoRutaId && (
            <div className="pointer-events-none absolute bottom-7 left-3 z-[400] px-3 py-1.5 rounded-md bg-[#1F2421]/85 text-[#F7F4EE] text-xs font-medium shadow-md flex items-center gap-2 max-w-[calc(100%-24px)]">
              <Ship className="w-3.5 h-3.5 text-[#D4B483] shrink-0" />
              <span className="truncate">
                En travesía:{' '}
                {RUTAS_CARTOGRAFICAS.find((r) => r.id === animandoRutaId)?.nombre}
              </span>
            </div>
          )}
        </div>

        {/* Side / Bottom Archival Detail Panel */}
        <aside className="bg-[#FCFBF8] p-4 sm:p-5 lg:h-[540px] lg:overflow-y-auto space-y-4 min-w-0">
          {seleccion.tipo === 'puerto' ? (
            <>
              <div className="space-y-1.5 border-b border-[#E4DDD1] pb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] text-[11px] font-semibold">
                    {ETIQUETA_TIPO_PUERTO[seleccion.puerto.tipo]}
                  </span>
                  <span className="text-xs font-mono text-[#8C7355]">
                    {seleccion.puerto.periodo}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#1F2421] leading-snug">
                  {seleccion.puerto.nombre}
                </h3>
                <p className="text-xs font-semibold text-[#8A6724] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0F5F63] shrink-0" />
                  <span>
                    {seleccion.puerto.subtitulo} · {seleccion.puerto.pais}
                  </span>
                </p>
              </div>

              <p className="text-sm text-[#1F2421]/85 leading-relaxed">
                {seleccion.puerto.descripcion}
              </p>

              {/* Linked Ships */}
              {barcosDetalle.length > 0 && (
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                    Vapores vinculados
                  </p>
                  {barcosDetalle.map((barco) => {
                    const rutaBarco = RUTAS_CARTOGRAFICAS.find(
                      (r) => r.barcoId === barco.id
                    );
                    return (
                      <div
                        key={barco.id}
                        className="rounded-lg border border-[#E4DDD1] bg-[#FAF7F0] p-3 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif text-sm font-semibold text-[#0F5F63] flex items-center gap-1.5">
                            <Ship className="w-3.5 h-3.5 shrink-0" />
                            {barco.nombre}
                          </span>
                          <span className="font-mono text-[10px] text-[#8C7355]">
                            {barco.anio}
                          </span>
                        </div>
                        <p className="text-xs text-[#1F2421]/80">{barco.ruta}</p>
                        <p className="text-[11px] text-[#8C7355]">
                          Pasajeros: {barco.pasajeros.join(', ')}
                        </p>
                        {rutaBarco && (
                          <button
                            type="button"
                            onClick={() => seleccionarRutaIndividual(rutaBarco)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F5F63] hover:underline cursor-pointer pt-0.5"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            Animar esta travesía
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Port Real Photo Gallery */}
              {seleccion.puerto.imagenes.length > 0 && (
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                    Archivo fotográfico ({seleccion.puerto.imagenes.length})
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {seleccion.puerto.imagenes.map((img, idx) => {
                      const items: LightboxItem[] = seleccion.puerto.imagenes.map(
                        (im) => ({
                          src: im.src,
                          titulo: seleccion.puerto.nombre,
                          pie: im.pie,
                          anio: seleccion.puerto.periodo,
                          lugar: seleccion.puerto.pais,
                        })
                      );
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => onOpenLightbox(items, idx)}
                          className="group relative rounded-md overflow-hidden border border-[#D8CFC2] bg-[#EFEAE0] cursor-pointer text-left"
                        >
                          <img
                            src={img.src}
                            alt={img.pie}
                            loading="lazy"
                            className={`w-full aspect-[4/3] object-cover ${
                              img.esRetratoVertical ? 'object-top' : 'object-center'
                            } group-hover:scale-105 transition-transform duration-300`}
                          />
                          <span className="absolute bottom-1 right-1 p-1 rounded bg-[#1F2421]/75 text-[#F7F4EE]">
                            <ZoomIn className="w-3 h-3" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Linked People */}
              {seleccion.puerto.personasVinculadas.length > 0 && (
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                    Personas vinculadas
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {seleccion.puerto.personasVinculadas.map((pv) => (
                      <button
                        key={pv.id}
                        type="button"
                        onClick={() => abrirPersonaPorId(pv.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0F5F63]/10 text-[#0F5F63] hover:bg-[#0F5F63] hover:text-[#F7F4EE] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <User className="w-3 h-3" />
                        {pv.nombre}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Contexto histórico link */}
              {onIrAContexto && seleccion.puerto.contextoId && (
                <div className="pt-2 border-t border-[#E4DDD1]">
                  <button
                    type="button"
                    onClick={() => onIrAContexto(seleccion.puerto.contextoId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5F63] hover:underline cursor-pointer"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    Leer el contexto histórico de esta rama
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Selected Route Detail View */
            <>
              <div className="space-y-1.5 border-b border-[#E4DDD1] pb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="px-2 py-0.5 rounded-full text-[#F7F4EE] text-[11px] font-semibold"
                    style={{ backgroundColor: seleccion.ruta.color }}
                  >
                    {seleccion.ruta.anio}
                  </span>
                  {seleccion.ruta.compania && (
                    <span className="text-[11px] text-[#8C7355] truncate">
                      {seleccion.ruta.compania}
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-2xl text-[#1F2421] leading-snug">
                  {seleccion.ruta.nombre}
                </h3>
                <p className="text-xs font-semibold text-[#0F5F63]">
                  {seleccion.ruta.origenTexto} → {seleccion.ruta.destinoTexto}
                </p>
              </div>

              <p className="text-sm text-[#1F2421]/85 leading-relaxed">
                {seleccion.ruta.resumen}
              </p>

              {/* Passengers */}
              <div className="rounded-lg border border-[#E4DDD1] bg-[#FAF7F0] p-3 space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                  Pasajeros / protagonistas
                </p>
                <ul className="text-xs text-[#1F2421]/90 space-y-0.5">
                  {seleccion.ruta.pasajeros.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>

              {/* Featured Image */}
              {seleccion.ruta.imagenDestacada && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [
                        {
                          src: seleccion.ruta.imagenDestacada!.src,
                          titulo: seleccion.ruta.nombre,
                          pie: seleccion.ruta.imagenDestacada!.pie,
                          anio: seleccion.ruta.anio,
                          lugar: `${seleccion.ruta.origenTexto} → ${seleccion.ruta.destinoTexto}`,
                        },
                      ],
                      0
                    )
                  }
                  className="group relative block w-full rounded-lg overflow-hidden border border-[#D8CFC2] bg-[#EFEAE0] cursor-pointer text-left"
                >
                  <img
                    src={seleccion.ruta.imagenDestacada.src}
                    alt={seleccion.ruta.imagenDestacada.pie}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1F2421]/80 text-[#F7F4EE] text-[11px]">
                    <ZoomIn className="w-3 h-3" /> Ampliar
                  </span>
                </button>
              )}

              {/* Clickable Ports along this route */}
              <div className="space-y-1.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C7355] font-semibold">
                  Escalas de la ruta
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {seleccion.ruta.puertosIds.map((pid) => {
                    const pt = PUERTOS_CARTOGRAFICOS.find((x) => x.id === pid);
                    if (!pt) return null;
                    return (
                      <button
                        key={pid}
                        type="button"
                        onClick={() => setSeleccion({ tipo: 'puerto', puerto: pt })}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFEAE0] text-[#1F2421]/85 hover:bg-[#0F5F63] hover:text-[#F7F4EE] text-xs font-medium transition-colors cursor-pointer"
                      >
                        <MapPin className="w-3 h-3" />
                        {pt.nombre}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E4DDD1]">
                <button
                  type="button"
                  onClick={() => reproducirTravesia(seleccion.ruta)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5F63] hover:bg-[#0A4346] text-[#F7F4EE] text-xs font-semibold cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  Reproducir travesía
                </button>
                {onIrAContexto && seleccion.ruta.contextoId && (
                  <button
                    type="button"
                    onClick={() => onIrAContexto(seleccion.ruta.contextoId)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5F63] hover:underline cursor-pointer"
                  >
                    <Landmark className="w-3.5 h-3.5" />
                    Contexto histórico
                  </button>
                )}
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
