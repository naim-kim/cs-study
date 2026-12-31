import { describe, it, expect } from 'vitest';
import { expandCard, renderCloze, clozeNumbers } from '../../src/lib/units';

const concept = { id: 'tcp-handshake', title: 'TCP', goals: ['interview' as const] };

describe('units', () => {
  it('expands basic and reverse cards with stable ids', () => {
    expect(expandCard({ id: 'syn', type: 'basic', front: 'Q', back: 'A' }, concept).map((u) => u.unitId)).toEqual(['tcp-handshake/syn']);
    expect(expandCard({ id: 'syn', type: 'reverse', front: 'Q', back: 'A' }, concept).map((u) => u.unitId)).toEqual(['tcp-handshake/syn', 'tcp-handshake/syn:rev']);
  });
  it('renders cloze deletions one at a time', () => {
    const t = '{{c1::SYN}} → {{c2::SYN-ACK::응답}} → ACK';
    expect(clozeNumbers(t)).toEqual([1, 2]);
    expect(renderCloze(t, 1)).toEqual({ prompt: '[...] → SYN-ACK → ACK', answer: 'SYN' });
    expect(renderCloze(t, 2)).toEqual({ prompt: 'SYN → [응답] → ACK', answer: 'SYN-ACK' });
    expect(expandCard({ id: 'hs', type: 'cloze', front: t }, concept).map((u) => u.unitId)).toEqual(['tcp-handshake/hs:c1', 'tcp-handshake/hs:c2']);
  });
});
