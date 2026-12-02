import { describe, expect, it } from 'vitest';

import { chargedText } from '../src/screens/payouts/detail';

const base = { total: '10', asset: 'USDT', networkFee: { asset: 'USDT' } };

describe('chargedText', () => {
  it('is empty until the payout is confirmed', () => {
    expect(chargedText({ ...base, status: 'pending_approval', networkFeeCharged: null })).toBe('—');
    expect(chargedText({ ...base, status: 'failed', networkFeeCharged: null })).toBe('—');
  });

  it('gives the total and the network fee charged in fact', () => {
    expect(chargedText({ ...base, status: 'confirmed', networkFeeCharged: '0.537466' })).toBe(
      '10 USDT + 0.537466 USDT',
    );
    expect(
      chargedText({ ...base, status: 'confirmed', networkFeeCharged: '1.465', networkFee: { asset: 'TRX' } }),
    ).toBe('10 USDT + 1.465 TRX');
  });

  it('leaves out a zero network fee', () => {
    expect(chargedText({ ...base, status: 'confirmed', networkFeeCharged: '0' })).toBe('10 USDT');
  });
});
