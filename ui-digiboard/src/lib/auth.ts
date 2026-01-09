import api from './api';

export const login = async (email: string, password: string): Promise<{ success: boolean; data?: any; message?: string }> => {
    try {
        const response = await api.post('/login', { email, password });

        if (response.data.success && response.data.data.token) {
            // Store token and user info
            localStorage.setItem('auth_token', response.data.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.data.user));
            return { success: true, data: response.data.data };
        }

        return { success: false, message: 'Login failed' };
    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'An error occurred during login',
        };
    }
};

export const logout = async (): Promise<void> => {
    try {
        await api.post('/logout');
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        // Clear local storage regardless of API response
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
};

export const getUser = (): any => {
    if (typeof window === 'undefined') return null;

    const userStr = localStorage.getItem('user');
    if (userStr) {
        try {
            return JSON.parse(userStr);
        } catch (error) {
            return null;
        }
    }
    return null;
};

export const isAuthenticated = (): boolean => {
    if (typeof window === 'undefined') return false;

    const token = localStorage.getItem('auth_token');
    return !!token;
};

export const requireAuth = (): boolean => {
    if (typeof window !== 'undefined' && !isAuthenticated()) {
        window.location.href = '/login';
        return false;
    }
    return true;
};
