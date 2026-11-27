import { useAuthStore } from "@/store/authStore";

export function subscribeToAuthState(onChange: () => void): () => void {
  return useAuthStore.subscribe((state, previousState) => {
    if (state.accessToken !== previousState.accessToken) onChange();
  });
}

export function getAuthSnapshot(): boolean {
  return Boolean(useAuthStore.getState().accessToken);
}

export function getServerAuthSnapshot(): boolean {
  return false;
}

export function setAccessToken(token: string): void {
  useAuthStore.getState().setAuth(token);
}

export function clearAccessToken(): void {
  useAuthStore.getState().clearAuth();
}
