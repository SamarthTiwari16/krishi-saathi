const API_BASE_URL = 'http://localhost:5000/api';

export interface CropRecommendationParams {
    N: number;
    P: number;
    K: number;
    ph: number;
    location: string;
    temperature?: number;
    humidity?: number;
    rainfall?: number;
}

export interface RecommendationResult {
    crop: string;
    confidence: number;
    reason: string;
}

export interface WeatherData {
    temperature: number;
    humidity: number;
    rainfall: number;
    description: string;
    icon: string;
}

export interface CropResponse {
    success: boolean;
    location: string;
    recommendations: RecommendationResult[];
    weather: WeatherData;
    advice: string[];
    error?: string;
}

export const api = {
    async getCropRecommendation(params: CropRecommendationParams): Promise<CropResponse> {
        try {
            const response = await fetch(`${API_BASE_URL}/crop-recommendation`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(params),
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error("Failed to fetch crop recommendations:", error);
            throw error;
        }
    },

    async getWeather(location: string): Promise<WeatherData | null> {
        try {
            const response = await fetch(`${API_BASE_URL}/weather?location=${encodeURIComponent(location)}`);
            if (!response.ok) return null;
            return await response.json();
        } catch (error) {
            console.error("Failed to fetch weather:", error);
            return null;
        }
    }
};
