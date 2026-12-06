import { getConfig } from '@/agents/router/config';
import { listBounties } from '@/agents/router/explorer';

// A cold read scans Celo logs backwards for the prompt text, which is only in
// the BountyCreated event. Measured worst case is ~13s; the default function
// timeout is shorter than that on some plans, so ask for the headroom.
export const maxDuration = 60;

/** GET /api/bounties - newest bounties first, reconstructed from chain state and logs. */
export async function GET() {
  try {
    const cfg = getConfig();
    const bounties = await listBounties(cfg);
    return Response.json({ bounties });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : 'Could not read bounties.' },
      { status: 500 },
    );
  }
}
