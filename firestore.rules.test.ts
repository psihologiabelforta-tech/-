// Security test specification payloads verifying all Dirty Dozen vectors are rejected by firestore.rules
export const DIRTY_DOZEN_PAYLOADS = [
  { name: 'Review with ghost field', collection: 'reviews', data: { authorName: 'User', haircut: '100ддд', rating: 5, comment: 'Ок', isVerified: true } },
  { name: 'Review with oversized comment', collection: 'reviews', data: { authorName: 'User', haircut: '100ддд', rating: 5, comment: 'x'.repeat(401) } },
  { name: 'Review with out-of-range rating', collection: 'reviews', data: { authorName: 'User', haircut: '100ддд', rating: 6, comment: 'Топ' } },
  { name: 'Review with spoofed timestamp', collection: 'reviews', data: { authorName: 'User', haircut: '100ддд', rating: 5, comment: 'Топ', createdAt: '2020-01-01T00:00:00Z' } },
  { name: 'Review with invalid ID', collection: 'reviews', docId: 'bad/id', data: { authorName: 'User', haircut: '100ддд', rating: 5, comment: 'Топ' } },
  { name: 'Unauthenticated review update', collection: 'reviews', op: 'update' },
  { name: 'Unauthenticated review delete', collection: 'reviews', op: 'delete' },
  { name: 'Proposal created pre-approved', collection: 'blacklistProposals', data: { candidateName: 'Гость', reason: 'Шум', proposedBy: 'Я', status: 'approved' } },
  { name: 'Proposal with ghost field', collection: 'blacklistProposals', data: { candidateName: 'Гость', reason: 'Шум', proposedBy: 'Я', status: 'pending', adminNote: 'hack' } },
  { name: 'Proposal with oversized reason', collection: 'blacklistProposals', data: { candidateName: 'Гость', reason: 'a'.repeat(301), proposedBy: 'Я', status: 'pending' } },
  { name: 'Unauthenticated proposal status update', collection: 'blacklistProposals', op: 'update', data: { status: 'approved' } },
  { name: 'Unverified admin email spoof', collection: 'blacklistProposals', op: 'delete', auth: { email: 'psihologiabelforta@gmail.com', email_verified: false } },
];
