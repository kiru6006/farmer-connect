import { ExternalLink, MapPin, ShieldCheck } from 'lucide-react';

export interface ApproxCoords {
  lat: number;
  lng: number;
  label: string;
}

const LOCATION_CENTROIDS: Array<{ match: string; lat: number; lng: number; label: string }> = [
  { match: 'nallampalli', lat: 12.0942, lng: 78.1494, label: 'Nallampalli, Dharmapuri' },
  { match: 'karimangalam', lat: 12.3019, lng: 78.2047, label: 'Karimangalam, Dharmapuri' },
  { match: 'pennagaram', lat: 12.1292, lng: 77.8981, label: 'Pennagaram, Dharmapuri' },
  { match: 'palacode', lat: 12.3046, lng: 78.0827, label: 'Palacode, Dharmapuri' },
  { match: 'mallapuram', lat: 12.2485, lng: 78.1052, label: 'Mallapuram, Palacode' },
  { match: 'harur', lat: 12.0493, lng: 78.4856, label: 'Harur, Dharmapuri' },
  { match: 'hosur', lat: 12.7409, lng: 77.8253, label: 'Hosur, Krishnagiri' },
  { match: 'krishnagiri', lat: 12.5186, lng: 78.2137, label: 'Krishnagiri District' },
  { match: 'salem', lat: 11.6643, lng: 78.1460, label: 'Salem District' },
  { match: 'dharmapuri', lat: 12.1211, lng: 78.1582, label: 'Dharmapuri District' },
  { match: 'tamil nadu', lat: 11.1271, lng: 78.6569, label: 'Tamil Nadu' },
];

export function resolveApproxCoords(locationText: string): ApproxCoords {
  const low = locationText.toLowerCase();
  for (const c of LOCATION_CENTROIDS) {
    if (low.includes(c.match)) return { lat: c.lat, lng: c.lng, label: c.label };
  }
  return { lat: 12.1211, lng: 78.1582, label: locationText || 'Dharmapuri, Tamil Nadu' };
}

export function formatPostDateTime(raw?: string): string {
  if (!raw) return '12 Dec 2026 · 08:30 PM IST';
  if (raw.includes('·') || raw.includes('IST')) return raw;
  const d = new Date(raw.includes('T') ? raw : `${raw}T14:30:00+05:30`);
  if (Number.isNaN(d.getTime())) return raw;
  const datePart = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const timePart = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  return `${datePart} · ${timePart} IST`;
}

export function LocationMapPreview({ locationText, lang }: { locationText: string; lang: 'ta' | 'en' }) {
  const coords = resolveApproxCoords(locationText);
  const delta = 0.045;
  const bbox = `${(coords.lng - delta).toFixed(4)},${(coords.lat - delta).toFixed(4)},${(coords.lng + delta).toFixed(4)},${(coords.lat + delta).toFixed(4)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coords.lat},${coords.lng}`;
  const osmLinkUrl = `https://www.openstreetmap.org/?mlat=${coords.lat}&mlon=${coords.lng}#map=13/${coords.lat}/${coords.lng}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-slate-200 bg-white text-[11px]">
        <span className="inline-flex items-center gap-1 font-bold text-slate-800">
          <MapPin className="h-3.5 w-3.5 text-rose-900" />
          {coords.label} ({coords.lat.toFixed(3)}°N, {coords.lng.toFixed(3)}°E)
        </span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
            <ShieldCheck className="h-3 w-3" />
            {lang === 'ta' ? 'தோராய கிராமப் பகுதி' : 'Approx Area Only'}
          </span>
          <a
            href={osmLinkUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-bold text-rose-900 hover:underline"
          >
            {lang === 'ta' ? 'வரைபடம் திற' : 'Open Map'} <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
      <iframe
        title={`Map of ${coords.label}`}
        src={osmEmbedUrl}
        loading="lazy"
        className="h-44 w-full border-0"
      />
    </div>
  );
}
