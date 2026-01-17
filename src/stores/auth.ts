import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authApi } from '../api/auth';
import router from '../router';

export const useAuthStore = defineStore('auth', () => {
  const accessToken = ref<string | null>(localStorage.getItem('accessToken'));
  const refreshToken = ref<string | null>(localStorage.getItem('refreshToken'));
  const user = ref<{ id: number; email: string } | null>(
    localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : null
  );

  const isAuthenticated = computed(() => !!accessToken.value && !!user.value);

  const setAuth = (tokens: { accessToken: string; refreshToken: string }, userData: { id: number; email: string }) => {
    accessToken.value = tokens.accessToken;
    refreshToken.value = tokens.refreshToken;
    user.value = userData;

    localStorage.setItem('accessToken', tokens.accessToken);
    localStorage.setItem('refreshToken', tokens.refreshToken);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const clearAuth = () => {
    accessToken.value = null;
    refreshToken.value = null;
    user.value = null;

    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  };

  const login = async (email: string, password: string) => {
    const response = await authApi.login({ email, password });
    setAuth(
      { accessToken: response.accessToken, refreshToken: response.refreshToken },
      response.user
    );
  };

  const register = async (email: string, password: string) => {
    const response = await authApi.register({ email, password });
    setAuth(
      { accessToken: response.accessToken, refreshToken: response.refreshToken },
      response.user
    );
  };

  const refreshTokenFn = async () => {
    if (!refreshToken.value) {
      throw new Error('No refresh token available');
    }

    const response = await authApi.refresh(refreshToken.value);
    accessToken.value = response.accessToken;
    localStorage.setItem('accessToken', response.accessToken);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuth();
      router.push('/login');
    }
  };

  return {
    accessToken,
    refreshToken,
    user,
    isAuthenticated,
    login,
    register,
    refreshToken,
    logout,
  };
});
