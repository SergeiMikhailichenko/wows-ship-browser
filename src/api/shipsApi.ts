import axios from 'axios';
import type { MediaPathResponse } from '@/types/common';
import type { NationsResponse } from '@/types/nations';
import type { ShipTypesResponse } from '@/types/shipTypes';
import type { ShipsResponse } from '@/types/ships';

interface Endpoints {
  vehicles: ShipsResponse;
  nations: NationsResponse;
  vehicle_types_common: ShipTypesResponse;
  media_path: MediaPathResponse;
}

async function request<K extends keyof Endpoints>(key: K, signal: AbortSignal) {
  const { data } = await axios.get<Endpoints[K]>(`/api/encyclopedia/en/${key}/`, {
    signal,
    timeout: 60_000,
  });
  if (data.status !== 'ok' || data.data == null) {
    throw new Error(`Invalid encyclopedia response: ${key}`);
  }
  return data.data;
}

export async function loadCatalog(signal: AbortSignal) {
  const [vehicles, nations, types, mediaPath] = await Promise.all([
    request('vehicles', signal),
    request('nations', signal),
    request('vehicle_types_common', signal),
    request('media_path', signal),
  ]);
  if (!Array.isArray(nations) || typeof mediaPath !== 'string' ||
      typeof vehicles !== 'object' || typeof types !== 'object') {
    throw new Error('Invalid catalog format');
  }
  return {
    ships: Object.values(vehicles),
    nations,
    shipTypes: Object.entries(types)
      .map(([key, type]) => ({ key, ...type }))
      .sort((a, b) => a.sort_order - b.sort_order),
    mediaPath,
  };
}
