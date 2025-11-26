import { useState } from 'react';
import { api, CropRecommendationParams, CropResponse } from '../lib/api';

export const useCropRecommendation = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<CropResponse | null>(null);

    const getRecommendations = async (params: CropRecommendationParams) => {
        setLoading(true);
        setError(null);
        try {
            const result = await api.getCropRecommendation(params);
            if (result.success) {
                setData(result);
            } else {
                setError(result.error || "Failed to get recommendations");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return {
        loading,
        error,
        data,
        getRecommendations
    };
};
