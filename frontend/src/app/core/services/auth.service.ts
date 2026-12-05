import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, from } from 'rxjs';
import type { Session } from '@supabase/supabase-js';
import { User, AuthResponse } from '../models/user.model';
import { supabaseClient } from '../config/supabase.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly router = inject(Router);

  currentUser = signal<User | null>(null);
  isAuthenticated = computed(() => !!this.currentUser());
  readonly ready: Promise<void>;

  constructor() {
    if (!supabaseClient) {
      this.ready = Promise.resolve();
      return;
    }

    this.ready = supabaseClient.auth.getSession().then(async ({ data, error }) => {
      if (error) {
        throw error;
      }
      await this.setUserFromSession(data.session);
    }).catch(error => {
      this.currentUser.set(null);
      console.error('Unable to restore Shaddas dashboard access.', error);
    });

    supabaseClient.auth.onAuthStateChange((_event, session) => {
      queueMicrotask(() => {
        void this.setUserFromSession(session).catch(error => {
          this.currentUser.set(null);
          console.error('Unable to verify Shaddas dashboard access.', error);
        });
      });
    });
  }

  private async setUserFromSession(session: Session | null): Promise<void> {
    if (!session?.user || !supabaseClient) {
      this.currentUser.set(null);
      return;
    }

    const { data: shop, error: shopError } = await supabaseClient
      .from('shops')
      .select('id, owner_id')
      .limit(1)
      .maybeSingle();
    if (shopError) {
      throw shopError;
    }

    let role: 'owner' | 'admin' | null =
      shop?.owner_id === session.user.id ? 'owner' : null;

    if (!role && shop) {
      const { data: membership, error: membershipError } = await supabaseClient
        .from('shop_admins')
        .select('shop_id')
        .eq('user_id', session.user.id)
        .eq('shop_id', shop.id)
        .limit(1)
        .maybeSingle();
      if (membershipError) {
        throw membershipError;
      }
      if (membership) {
        role = 'admin';
      }
    }

    if (!role) {
      this.currentUser.set(null);
      return;
    }

    this.currentUser.set({
      id: session.user.id,
      email: session.user.email ?? '',
      name: (session.user.user_metadata?.['name'] as string | undefined)
        ?? session.user.email?.split('@')[0]
        ?? (role === 'owner' ? 'Shop Owner' : 'Shop Admin'),
      role,
      is_active: true,
      created_at: session.user.created_at ?? new Date().toISOString()
    });
  }

  login(credentials: { email: string; password: string }): Observable<AuthResponse> {
    if (!supabaseClient) {
      return from(Promise.reject(new Error('Supabase is not configured.')));
    }

    return from((async () => {
      const { data, error } = await supabaseClient.auth.signInWithPassword(credentials);
      if (error) {
        throw error;
      }

      await this.setUserFromSession(data.session);
      if (!this.currentUser()) {
        await supabaseClient.auth.signOut();
        throw new Error('This account is not configured as the Shaddas owner or an authorised shop administrator.');
      }

      return {
        user: this.currentUser()!,
        tokens: {
          access: data.session?.access_token ?? '',
          refresh: data.session?.refresh_token ?? ''
        }
      };
    })());
  }

  sendPasswordReset(email: string): Observable<void> {
    if (!supabaseClient) {
      return from(Promise.reject(new Error('Supabase is not configured.')));
    }

    return from(supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/owner/login`
    }).then(({ error }) => {
      if (error) throw error;
    }));
  }

  logout(): void {
    if (supabaseClient) void supabaseClient.auth.signOut();
    this.currentUser.set(null);
    this.router.navigate(['/owner/login']);
  }
}
