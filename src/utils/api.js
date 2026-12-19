import { Platform } from 'react-native';
import Constants from 'expo-constants';

function getAddress() {
    if (process.env.EXPO_PUBLIC_API_URL)
        return process.env.EXPO_PUBLIC_API_URL.replace(/\/$/, '');
    if (Platform.OS === 'web')
        return 'http://' + window.location.hostname + ':3000';

    const host = Constants.expoConfig?.hostUri?.split(':')[0];
    return 'http://' + (host || 'localhost') + ':3000';
}

export async function api(path, method = 'GET', body, token) {
    const headers = {};
    if (body) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = 'Bearer ' + token;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    let response;
    let data;
    try {
        response = await fetch(getAddress() + path, {
            method, headers, body: JSON.stringify(body), signal: controller.signal
        });
        if (response.status === 204) return;
        data = await response.json();
    } catch {
        throw new Error('Could not reach DishBook. Check your connection and try again.');
    } finally {
        clearTimeout(timeout);
    }

    if (!response.ok) {
        const error = new Error(data.error || 'The request failed. Please try again.');
        error.status = response.status;
        throw error;
    }
    return data;
}
