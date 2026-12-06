/**
 * Regenerate agents/router/known-questions.ts from Celo mainnet.
 * Run: npx tsx scripts/dump-bounty-questions.mts > agents/router/known-questions.ts
 *
 * The prompt text lives only in the BountyCreated event, and Forno caps a
 * getLogs range at 5000 blocks, so this walks the whole escrow history once
 * (~35s) and prints the seed module the explorer reads at runtime.
 */
process.loadEnvFile('.env');

import { getConfig } from '../agents/router/config';
import { publicClientFor } from '../agents/router/clients';

const abi = [
  {
    type: 'event',
    name: 'BountyCreated',
    inputs: [
      { name: 'bountyId', type: 'uint256', indexed: true },
      { name: 'requester', type: 'address', indexed: true },
      { name: 'token', type: 'address', indexed: true },
      { name: 'rewardPerResponse', type: 'uint96', indexed: false },
      { name: 'responsesRequired', type: 'uint8', indexed: false },
      { name: 'deadline', type: 'uint64', indexed: false },
      { name: 'promptHash', type: 'bytes32', indexed: false },
      { name: 'prompt', type: 'string', indexed: false },
    ],
  },
] as const;

const cfg = getConfig();
const client = publicClientFor(cfg);
const head = await client.getBlockNumber();
const floor = cfg.escrowDeployBlock ?? BigInt(0);
const CHUNK = BigInt(5000);
const CONCURRENCY = 24;

const out: Record<string, { question: string; tx: string; block: string }> = {};
let cursor = head;
while (cursor >= floor) {
  const windows: Array<{ from: bigint; to: bigint }> = [];
  for (let i = 0; i < CONCURRENCY && cursor >= floor; i++) {
    const from = cursor - CHUNK + BigInt(1) > floor ? cursor - CHUNK + BigInt(1) : floor;
    windows.push({ from, to: cursor });
    if (from === floor) {
      cursor = floor - BigInt(1);
      break;
    }
    cursor = from - BigInt(1);
  }
  const pages = await Promise.all(
    windows.map((w) =>
      client.getContractEvents({
        address: cfg.escrow,
        abi,
        eventName: 'BountyCreated',
        fromBlock: w.from,
        toBlock: w.to,
      }),
    ),
  );
  for (const page of pages) {
    for (const log of page) {
      const args = log.args as { bountyId?: bigint; prompt?: string };
      if (args.bountyId === undefined || typeof args.prompt !== 'string') continue;
      out[args.bountyId.toString()] = {
        question: args.prompt,
        tx: log.transactionHash,
        block: log.blockNumber.toString(),
      };
    }
  }
}

const sorted = Object.fromEntries(Object.entries(out).sort((a, b) => Number(a[0]) - Number(b[0])));
const lines = Object.entries(sorted).map(
  ([id, v]) => `  '${id}': { question: ${JSON.stringify(v.question)}, tx: '${v.tx}', block: '${v.block}' },`,
);

console.log(`import type { Hash } from 'viem';

/**
 * BountyCreated events already read from Celo mainnet, keyed by bounty id.
 *
 * The prompt text lives only in the event log, and Forno caps a getLogs range
 * at 5000 blocks, so a cold read of the whole escrow history is ~880 RPC calls
 * and ~35s. This file is that history, captured once, so a cold function can
 * answer the page without scanning. Anything newer than the newest entry here
 * is found by a bounded recent scan in explorer.ts.
 *
 * Regenerate with: npx tsx scripts/dump-bounty-questions.mts
 */
export const KNOWN_QUESTIONS: Record<string, { question: string; tx: Hash; block: string }> = {
${lines.join('\n')}
};`);
