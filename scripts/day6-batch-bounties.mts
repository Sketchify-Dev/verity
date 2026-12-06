/**
 * Batch bounty creation for the demo feed.
 * Run: npx tsx scripts/day6-batch-bounties.mts [--confirm]
 *
 * Creates one $0.01 bounty (2 x $0.005) per question, router self-funded.
 * Dry run by default. Mainnet only.
 */
process.loadEnvFile('.env');

import { parseUnits } from 'viem';
import { getConfig } from '../agents/router/config';
import { createBounty } from '../agents/router/bounty';
import { getSigner } from '../agents/router/signer';
import { publicClientFor } from '../agents/router/clients';

const CONFIRM = process.argv.includes('--confirm');

const QUESTIONS = [
  'What does a 50kg bag of maize cost in Kisumu this week?',
  'How much is a litre of petrol in Lagos right now?',
  'What is the going rate for a boda boda ride across Nairobi CBD?',
  'How much does a plate of ugali and sukuma wiki cost in Eldoret?',
  'What is the price of a 1kg tin of rice in Accra markets today?',
  'How much does a monthly data bundle cost on Safaricom in Kenya?',
  'What is the current price of a bag of cement in Kampala?',
  'How much does a haircut cost in a Kigali barbershop?',
  'What is the price of a litre of cooking oil in Dar es Salaam?',
  'How much does a second-hand smartphone go for in Kumasi?',
];

if (process.env.CHAIN_ID !== '42220') throw new Error('Mainnet only. Set CHAIN_ID=42220.');

const cfg = getConfig();
const signer = await getSigner(cfg);
const client = publicClientFor(cfg);

const rewardPerResponse = parseUnits('0.005', 6);
const total = rewardPerResponse * 2n * BigInt(QUESTIONS.length);

const usdcBalance = await client.readContract({
  address: cfg.usdc,
  abi: [{ type: 'function', name: 'balanceOf', stateMutability: 'view', inputs: [{ name: 'a', type: 'address' }], outputs: [{ type: 'uint256' }] }],
  functionName: 'balanceOf',
  args: [signer.address],
});

console.log(`router: ${signer.address}`);
console.log(`USDC: ${Number(usdcBalance) / 1e6} (need ${Number(total) / 1e6} for ${QUESTIONS.length} bounties)`);
if (usdcBalance < total) throw new Error('Not enough USDC for the batch.');

if (!CONFIRM) {
  QUESTIONS.forEach((q, i) => console.log(`${i + 1}. ${q}`));
  console.log('Dry run. Re-run with --confirm to send.');
  process.exit(0);
}

const deadline = Math.floor(Date.now() / 1000) + 7 * 86400;
const created: { id: string; tx: string; question: string }[] = [];

for (const [i, question] of QUESTIONS.entries()) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await createBounty({ cfg, signer, question, rewardPerResponse, responsesRequired: 2, deadline });
      created.push({ id: r.bountyId, tx: r.txHash, question });
      console.log(`${i + 1}/${QUESTIONS.length} bounty ${r.bountyId}: ${r.txHash}`);
      break;
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (attempt === 3) throw e;
      console.log(`  retry ${attempt} after: ${msg.slice(0, 90)}`);
      await new Promise((r) => setTimeout(r, 4000));
    }
  }
}

console.log('\n=== created ===');
for (const c of created) console.log(`${c.id}\t${c.tx}\t${c.question}`);
