import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Cloud, Sun, CloudRain, Wind, Droplets, Eye } from 'lucide-react-native';
import WeatherForecastCard from '@/components/WeatherForecastCard';
import WeatherAlert from '@/components/WeatherAlert';

export default function WeatherScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [weatherData, setWeatherData] = useState({
    current: {
      temperature: 28,
      condition: 'Partly Cloudy',
      humidity: 65,
      windSpeed: 12,
      visibility: 10,
      uvIndex: 6,
    },
    forecast: [
      { day: 'Today', high: 32, low: 22, condition: 'Sunny', icon: Sun },
      { day: 'Tomorrow', high: 30, low: 20, condition: 'Cloudy', icon: Cloud },
      { day: 'Day 3', high: 28, low: 18, condition: 'Rainy', icon: CloudRain },
      { day: 'Day 4', high: 26, low: 16, condition: 'Rainy', icon: CloudRain },
      { day: 'Day 5', high: 29, low: 19, condition: 'Partly Cloudy', icon: Cloud },
    ],
    alerts: [
      {
        id: '1',
        type: 'warning',
        title: 'Heavy Rain Alert / भारी बारिश की चेतावनी',
        message: 'Heavy rainfall expected in next 24 hours. Protect your crops. / अगले 24 घंटों में भारी बारिश की संभावना। अपनी फसल को सुरक्षित रखें।',
        time: '2 hours ago'
      }
    ]
  });

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>मौसम पूर्वानुमान / Weather Forecast</Text>
          <Text style={styles.location}>📍 Punjab, India</Text>
        </View>

        {/* Weather Alerts */}
        {weatherData.alerts.map((alert) => (
          <WeatherAlert key={alert.id} alert={alert} />
        ))}

        {/* Current Weather */}
        <View style={styles.currentWeatherCard}>
          <View style={styles.currentWeatherMain}>
            <Cloud size={80} color="#3B82F6" />
            <View style={styles.currentWeatherInfo}>
              <Text style={styles.currentTemperature}>{weatherData.current.temperature}°C</Text>
              <Text style={styles.currentCondition}>{weatherData.current.condition}</Text>
              <Text style={styles.currentConditionHindi}>आंशिक बादल</Text>
            </View>
          </View>
          
          <View style={styles.currentWeatherDetails}>
            <View style={styles.weatherDetailItem}>
              <Droplets size={20} color="#3B82F6" />
              <Text style={styles.weatherDetailLabel}>Humidity / आर्द्रता</Text>
              <Text style={styles.weatherDetailValue}>{weatherData.current.humidity}%</Text>
            </View>
            <View style={styles.weatherDetailItem}>
              <Wind size={20} color="#3B82F6" />
              <Text style={styles.weatherDetailLabel}>Wind / हवा</Text>
              <Text style={styles.weatherDetailValue}>{weatherData.current.windSpeed} km/h</Text>
            </View>
            <View style={styles.weatherDetailItem}>
              <Eye size={20} color="#3B82F6" />
              <Text style={styles.weatherDetailLabel}>Visibility / दृश्यता</Text>
              <Text style={styles.weatherDetailValue}>{weatherData.current.visibility} km</Text>
            </View>
          </View>
        </View>

        {/* 5-Day Forecast */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>5-Day Forecast / 5 दिन का पूर्वानुमान</Text>
          {weatherData.forecast.map((day, index) => (
            <WeatherForecastCard key={index} forecast={day} />
          ))}
        </View>

        {/* Farming Advice Based on Weather */}
        <View style={styles.adviceCard}>
          <Text style={styles.adviceTitle}>🌾 मौसम आधारित सलाह / Weather-based Advice</Text>
          <Text style={styles.adviceText}>
            • Rain expected tomorrow - cover sensitive crops / कल बारिश की संभावना - संवेदनशील फसलों को ढकें{'\n'}
            • Good humidity for rice cultivation / चावल की खेती के लिए अच्छी आर्द्रता{'\n'}
            • Monitor for fungal diseases due to moisture / नमी के कारण कवक रोगों पर नज़र रखें
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  location: {
    fontSize: 16,
    color: '#6B7280',
  },
  currentWeatherCard: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  currentWeatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  currentWeatherInfo: {
    marginLeft: 20,
    flex: 1,
  },
  currentTemperature: {
    fontSize: 48,
    fontWeight: '700',
    color: '#1F2937',
  },
  currentCondition: {
    fontSize: 18,
    color: '#6B7280',
    marginTop: 4,
  },
  currentConditionHindi: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 2,
  },
  currentWeatherDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  weatherDetailItem: {
    alignItems: 'center',
  },
  weatherDetailLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  weatherDetailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 2,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  adviceCard: {
    backgroundColor: '#FEF3C7',
    margin: 20,
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  adviceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 12,
  },
  adviceText: {
    fontSize: 16,
    color: '#92400E',
    lineHeight: 24,
  },
});