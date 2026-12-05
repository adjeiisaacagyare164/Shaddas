import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(),
      signInWithPassword: vi.fn(),
      signOut: vi.fn()
    },
    from: vi.fn()
  }
}));

vi.mock('../config/supabase.config', () => ({
  supabaseClient: mocks.supabase
}));

import { AuthService } from './auth.service';

describe('AuthService', () => {
  const shop = { id: 'shaddas-shop-id', owner_id: 'owner-id' };
  const ownerSession = {
    access_token: 'access-token',
    refresh_token: 'refresh-token',
    user: {
      id: 'owner-id',
      email: 'owner@shaddas.com',
      created_at: '2024-01-01T00:00:00.000Z',
      user_metadata: {}
    }
  };
  const adminSession = {
    ...ownerSession,
    user: { ...ownerSession.user, id: 'admin-id', email: 'admin@shaddas.com' }
  };

  let shopAdminQuery: {
    eq: ReturnType<typeof vi.fn>;
    maybeSingle: ReturnType<typeof vi.fn>;
  } | undefined;

  beforeEach(() => {
    vi.clearAllMocks();
    shopAdminQuery = undefined;
    mocks.supabase.auth.getSession.mockResolvedValue({
      data: { session: null },
      error: null
    });
    mocks.supabase.auth.onAuthStateChange.mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn() } }
    });
    mocks.supabase.auth.signOut.mockResolvedValue({ error: null });
  });

  function configureLogin(account: 'owner' | 'admin' | 'unauthorised'): void {
    const session = account === 'owner' ? ownerSession : adminSession;
    const membership = account === 'admin' ? { shop_id: shop.id } : null;
    mocks.supabase.auth.signInWithPassword.mockResolvedValue({
      data: { session },
      error: null
    });
    mocks.supabase.from.mockImplementation((table: string) => {
      const query = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn()
      };

      if (table === 'shops') {
        query.maybeSingle.mockResolvedValue({
          data: account === 'owner' ? { ...shop, owner_id: ownerSession.user.id } : shop,
          error: null
        });
      } else {
        shopAdminQuery = query;
        query.maybeSingle.mockResolvedValue({ data: membership, error: null });
      }

      return query;
    });
  }

  async function createService(): Promise<AuthService> {
    const injector = Injector.create({
      providers: [{
        provide: Router,
        useValue: { navigate: vi.fn() }
      }]
    });
    const service = runInInjectionContext(injector, () => new AuthService());
    await service.ready;
    return service;
  }

  it('recognises the shop owner as owner without querying shop_admins', async () => {
    configureLogin('owner');
    const service = await createService();

    const response = await firstValueFrom(service.login({
      email: 'owner@shaddas.com',
      password: 'password'
    }));

    expect(response.user.role).toBe('owner');
    expect(mocks.supabase.from).toHaveBeenCalledTimes(1);
    expect(mocks.supabase.from).toHaveBeenCalledWith('shops');
  });

  it('recognises a shop administrator by user and Shaddas shop membership', async () => {
    configureLogin('admin');
    const service = await createService();

    const response = await firstValueFrom(service.login({
      email: 'admin@shaddas.com',
      password: 'password'
    }));

    expect(response.user.role).toBe('admin');
    expect(mocks.supabase.from).toHaveBeenCalledWith('shop_admins');
    expect(shopAdminQuery?.eq).toHaveBeenCalledWith('user_id', 'admin-id');
    expect(shopAdminQuery?.eq).toHaveBeenCalledWith('shop_id', shop.id);
  });

  it('rejects a user who is neither the owner nor an authorised shop administrator', async () => {
    configureLogin('unauthorised');
    const service = await createService();

    await expect(firstValueFrom(service.login({
      email: 'admin@shaddas.com',
      password: 'password'
    }))).rejects.toThrow('not configured as the Shaddas owner or an authorised shop administrator');

    expect(mocks.supabase.auth.signOut).toHaveBeenCalled();
  });
});
