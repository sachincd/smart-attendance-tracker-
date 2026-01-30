// Basic API fetch wrapper
const API_BASE = 'http://localhost:5000/api';

export async function apiFetch(endpoint: string, method: string = 'GET', body?: any) {
    const headers: HeadersInit = {
        'Content-Type': 'application/json'
    };
    
    // Auth token could go here if using JWT
    
    const config: RequestInit = {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined
    };
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'API Request Failed');
        }
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}
