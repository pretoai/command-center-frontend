
import { useState, useEffect } from 'react';
import { City } from '@/types/city';

export const useCityData = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  
  // Calculate city count
  const cityCount = {
    active: cities.filter(city => city.status === 'active').length,
    inSetup: cities.filter(city => city.status === 'inSetup').length,
    paused: cities.filter(city => city.status === 'paused').length,
    total: cities.length,
    coveragePercentage: 68 // This would be calculated based on actual data
  };
  
  useEffect(() => {
    // Simulate API call to fetch cities
    const fetchCities = async () => {
      setLoading(true);
      
      // Simulated delay for API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock data
      const mockCities: City[] = [
        {
          id: '1',
          name: 'New York',
          country: 'United States',
          region: 'North America',
          status: 'active',
          priority: 'high',
          completeness: 87,
          activeMetrics: 18,
          lastUpdated: '2 hours ago',
          frequency: 'Daily'
        },
        {
          id: '2',
          name: 'London',
          country: 'United Kingdom',
          region: 'Europe',
          status: 'active',
          priority: 'high',
          completeness: 92,
          activeMetrics: 16,
          lastUpdated: '6 hours ago',
          frequency: 'Daily'
        },
        {
          id: '3',
          name: 'Tokyo',
          country: 'Japan',
          region: 'Asia',
          status: 'active',
          priority: 'high',
          completeness: 78,
          activeMetrics: 14,
          lastUpdated: '1 day ago',
          frequency: 'Daily'
        },
        {
          id: '4',
          name: 'Sydney',
          country: 'Australia',
          region: 'Oceania',
          status: 'inSetup',
          priority: 'medium',
          completeness: 45,
          activeMetrics: 8,
          lastUpdated: '3 days ago',
          frequency: 'Weekly'
        },
        {
          id: '5',
          name: 'Cape Town',
          country: 'South Africa',
          region: 'Africa',
          status: 'inSetup',
          priority: 'medium',
          completeness: 32,
          activeMetrics: 6,
          lastUpdated: '5 days ago',
          frequency: 'Weekly'
        },
        {
          id: '6',
          name: 'Rio de Janeiro',
          country: 'Brazil',
          region: 'South America',
          status: 'active',
          priority: 'medium',
          completeness: 67,
          activeMetrics: 12,
          lastUpdated: '12 hours ago',
          frequency: 'Daily'
        },
        {
          id: '7',
          name: 'Berlin',
          country: 'Germany',
          region: 'Europe',
          status: 'active',
          priority: 'medium',
          completeness: 81,
          activeMetrics: 14,
          lastUpdated: '1 day ago',
          frequency: 'Daily'
        },
        {
          id: '8',
          name: 'Dubai',
          country: 'United Arab Emirates',
          region: 'Asia',
          status: 'paused',
          priority: 'low',
          completeness: 54,
          activeMetrics: 8,
          lastUpdated: '10 days ago',
          frequency: 'Monthly'
        }
      ];
      
      setCities(mockCities);
      setLoading(false);
    };
    
    fetchCities();
  }, []);
  
  return {
    cities,
    loading,
    cityCount,
    selectedCities,
    setSelectedCities
  };
};
