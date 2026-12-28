import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/email/sendLeadNotification', () => ({ trySendLeadNotification: vi.fn() }));
vi.mock('@/lib/rateLimit', () => ({
  getClientIp: () => '127.0.0.1',
  checkRateLimit: vi.fn(() => ({ allowed: true })),
  checkSupabaseRateLimit: vi.fn(async () => ({ allowed: true })),
}));
vi.mock('@/lib/site', () => ({ getSiteUrl: () => 'https://tripmategeorgia.com' }));

import { POST } from './route';
import { trySendLeadNotification } from '@/lib/email/sendLeadNotification';

const valid = { name: 'Test', agency: 'Example Agency', email: 'agent@example.com', whatsapp: '', market: 'Kuwait', message: 'Please contact us about a group trip.' };
const request = (data: unknown) => new Request('http://localhost/api/agency-enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

describe('agency enquiries', () => {
  beforeEach(() => vi.clearAllMocks());
  it('rejects invalid requests without sending mail', async () => {
    const result = await POST(request({ ...valid, email: 'invalid' }));
    expect(result.status).toBe(400);
    expect(trySendLeadNotification).not.toHaveBeenCalled();
  });
  it('sends the partnership information and confirms only on success', async () => {
    vi.mocked(trySendLeadNotification).mockResolvedValue(true);
    const result = await POST(request(valid));
    expect(result.status).toBe(200);
    expect(trySendLeadNotification).toHaveBeenCalledWith(expect.objectContaining({ type: 'agency_partnership', email: valid.email, details: [['Agency', valid.agency], ['Market', valid.market]] }));
  });
  it('reports a delivery failure rather than a false success', async () => {
    vi.mocked(trySendLeadNotification).mockResolvedValue(false);
    const result = await POST(request(valid));
    expect(result.status).toBe(503);
  });
});
