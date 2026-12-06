import type { Hash } from 'viem';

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
  '1': { question: "What are we building after church service today?", tx: '0x7c60bb0e7c3bd5db20707bddac527382a9e8a6c46d38b05b317dc91c14a0562c', block: '80397687' },
  '2': { question: "How was service today?", tx: '0xf8ecd4a04560bd1b9fcf02d2fa00f73b19cf9053f0d2f095f64a4fae65ad798e', block: '80431754' },
  '3': { question: "FUTA peeps, how's preparation for resumption going?", tx: '0x33660febea502b5be1011c55cb06008b51502adad256577050d20b8a7f2881bc', block: '80432828' },
  '4': { question: "Rate this project from 1 to 10?.", tx: '0x799a1be8759d29e63667cd9247760e7320010eb0a48f49cac88f20b1ce5580cd', block: '80432892' },
  '5': { question: "You guys suggestion on what to add or remove here?", tx: '0xbb5a46d2d1181d5905d1d5440315ae798f123fd1a48d93e51bf7a2d97fd70d82', block: '80436098' },
  '6': { question: "The account menu is now working properly.\n\nIt's now closes like a pro. Outside pointer click and Escape now close it, with focus returned to the trigger, matching the currency picker pattern.\n\nGive it a try and lemme know your feedbacks", tx: '0xaf921c8932aa76036b7714445adf27441d331dffa9b5ed183cf09192ea4f2265', block: '80438091' },
  '7': { question: "Currency switcher works generally now. Try it out on every page and gimme a feedback", tx: '0x6fb1982e823048ef1fe6a27c7b9abb9717ef7d23363e2acd751ba079a482068d', block: '80438162' },
  '8': { question: "Need dark mode?", tx: '0xd6021843427cf66407659eb2b940caefc799a928290834d944945a5509aff8e8', block: '80438331' },
  '9': { question: "Any other suggestion or idea to be added here asap?", tx: '0x61fd137bc05b923da4f44f4f1dd96603a5167ea04100ded483c83c7aa5f75ba2', block: '80438695' },
  '10': { question: "Auto payment has been added, not triggered immediately btw, in case the requester wasn't able to approve the bounty due to one issue or the othe.", tx: '0xd63e6f1122a09b1d3cf3c7f79a57dc14278a130ec20e9b4909f9c591fe0dec0d', block: '80470336' },
  '11': { question: "Regarding you guys request, bounty publishers can be able to see their balance like everyone else, they are all users like you, so anyone can publish bounties", tx: '0xf11edcca01376296d9bff1735c9b829de27447a3f265e002ae3791bd71ae2f05', block: '80470746' },
  '12': { question: "Dark mode added, how do you feel?", tx: '0x18a366b282f836a1a00006887e2cea0200616dc60a4b28b8af07583b39870565', block: '80475227' },
  '13': { question: "The wallet recovery password has been shipped with embedded wallets, give it a try and rate it or Lemme know if there's any changes to make", tx: '0x495f74d2e63013e217bcf5be8a74372e7b9a9e3286d256eebde795138a4bf62c', block: '80475746' },
  '14': { question: "Any other features do you guys need? Name them, I will try to make it possible.", tx: '0x8bcae4ce72c71f54aab4e0001748323373781521aafc91ccb6c6f7a405b82cd6', block: '80475842' },
  '15': { question: "What is the current price of maize in Kisumu?", tx: '0xf098b3977765788cc636f7ac7c781b1fcad1b5eb071e0cbae9b2b233fb1a289f', block: '84169233' },
  '16': { question: "What is the current price of maize in Kisumu?", tx: '0x72e887c88b369e35f82a20aadc21c261028dc27afd6dfd2a788981352d84c497', block: '84616897' },
  '17': { question: "What does a 50kg bag of maize cost in Kisumu this week?", tx: '0x64675be3fd4a78bbeaf895a294c75c168f0a4678f59eebf456b5d5648e6b7ba1', block: '84618669' },
  '18': { question: "How much is a litre of petrol in Lagos right now?", tx: '0x26a8fb2b7315cf5bf3ff9554abdc740d29d407a45d7ef870c6afbbbf739e168d', block: '84618690' },
  '19': { question: "What is the going rate for a boda boda ride across Nairobi CBD?", tx: '0xe80dbe3e28db49b83b9879fdf9d6da36f26837f4e4ab9f9c484fd65a528a25ed', block: '84618695' },
  '20': { question: "How much does a plate of ugali and sukuma wiki cost in Eldoret?", tx: '0x07fedc8ae9e0e2f138e1637620670688cf1f8d3587a5f7e55f93c1da677e29d9', block: '84618705' },
  '21': { question: "What is the price of a 1kg tin of rice in Accra markets today?", tx: '0xdb2bcada8da740474edaa0676f100147327efe558ffc8eb391a1358d83c3da51', block: '84618708' },
  '22': { question: "How much does a monthly data bundle cost on Safaricom in Kenya?", tx: '0xb4466251564e4a81b97154501e44e3bf772604451cc3d4d700530ed3ed7bfb65', block: '84618722' },
  '23': { question: "What is the current price of a bag of cement in Kampala?", tx: '0xf6fd108871ad52cbb87b93225b50ba79a5c2a786723ccc651bee262f9c21901e', block: '84618733' },
  '24': { question: "How much does a haircut cost in a Kigali barbershop?", tx: '0xbe1602209be5d5d193562a61ed131b2fcb0faa0e836f04e79dcf49efd48b8508', block: '84618736' },
  '25': { question: "What is the price of a litre of cooking oil in Dar es Salaam?", tx: '0x6436e341cc190b3479418d6f530e2d8296fb1a870cc816c312f2050d57610822', block: '84618739' },
  '26': { question: "How much does a second-hand smartphone go for in Kumasi?", tx: '0xddda75f190e9beb3b17e0305acf0dc729ac5b3d62e5a17a858b9181afc4c3430', block: '84618742' },
};
