import axios from 'axios';
import type { MediaPathResponse } from '@/types/common';
import type { NationsResponse } from '@/types/nations';
import type { ShipsResponse } from '@/types/ships';
import type { ShipTypesResponse } from '@/types/shipTypes';

export async function getMediaPath(): Promise<MediaPathResponse> {
  const apiLink = '/api/encyclopedia/en/media_path/';
  const response = await axios.get<MediaPathResponse>(apiLink);
  return response.data;
}

export async function getNations(): Promise<NationsResponse> {
  const apiLink = '/api/encyclopedia/en/nations/';
  const response = await axios.get<NationsResponse>(apiLink);
  return response.data;
}

export async function getShips(): Promise<ShipsResponse> {
  const apiLink = '/api/encyclopedia/en/vehicles/';
  const response = await axios.get(apiLink);
  return response.data;
}

export async function getShipTypes(): Promise<ShipTypesResponse> {
  const apiLink = '/api/encyclopedia/en/vehicle_types_common/';
  const response = await axios.get<ShipTypesResponse>(apiLink);
  return response.data;
}
