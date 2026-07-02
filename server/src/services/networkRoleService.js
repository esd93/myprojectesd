import { mockNetworks } from '../data/mockNetworks.js';

// This is the single seam to swap when the real company API is available:
// replace the body of getRolesByNetworkId with a fetch() call to that API
// (using API_BASE_URL / API_KEY from env) while keeping the same return shape
// and thrown NetworkNotFoundError, so routes/ and the frontend need no changes.

export class NetworkNotFoundError extends Error {
  constructor(networkId) {
    super(`No company found for network ID "${networkId}"`);
    this.name = 'NetworkNotFoundError';
  }
}

const SIMULATED_LATENCY_MS = 300;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getRolesByNetworkId(networkId) {
  await delay(SIMULATED_LATENCY_MS);

  const record = mockNetworks[networkId.toUpperCase()];
  if (!record) {
    throw new NetworkNotFoundError(networkId);
  }

  return {
    networkId: record.networkId,
    companyName: record.companyName,
    roles: record.roles,
  };
}
