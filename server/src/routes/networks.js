import { Router } from 'express';
import { getRolesByNetworkId, NetworkNotFoundError } from '../services/networkRoleService.js';

const router = Router();

const NETWORK_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

router.get('/:networkId/roles', async (req, res) => {
  const { networkId } = req.params;

  if (!NETWORK_ID_PATTERN.test(networkId)) {
    return res.status(400).json({ error: 'Invalid network ID format.' });
  }

  try {
    const result = await getRolesByNetworkId(networkId);
    res.json(result);
  } catch (err) {
    if (err instanceof NetworkNotFoundError) {
      return res.status(404).json({ error: err.message });
    }
    console.error('Failed to fetch roles for network', networkId, err);
    res.status(502).json({ error: 'Upstream lookup failed. Please try again later.' });
  }
});

export default router;
