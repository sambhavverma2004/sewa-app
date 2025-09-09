import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrendingUp, TrendingDown, Minus, MapPin, Calendar } from 'lucide-react-native';
import MarketPriceCard from '@/components/MarketPriceCard';
import PriceChart from '@/components/PriceChart';

export default function MarketScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('wheat');
  const [marketData, setMarketData] = useState({
    crops: [
      {
        id: 'wheat',
        name: 'Wheat / गेहूं',
        price: 2150,
        change: 50,
        changePercent: 2.4,
        unit: 'per quintal',
        market: 'Ludhiana Mandi'
      },
      {
        id: 'rice',
        name: 'Rice / चावल',
        price: 1850,
        change: -25,
        changePercent: -1.3,
        unit: 'per quintal',
        market: 'Amritsar Mandi'
      },
      {
        id: 'maize',
        name: 'Maize / मक्का',
        price: 1420,
        change: 0,
        changePercent: 0,
        unit: 'per quintal',
        market: 'Bathinda Mandi'
      },
      {
        id: 'sugarcane',
        name: 'Sugarcane / गन्ना',
        price: 325,
        change: 15,
        changePercent: 4.8,
        unit: 'per quintal',
        market: 'Jalandhar Mandi'
      },
      {
        id: 'cotton',
        name: 'Cotton / कपास',
        price: 5200,
        change: -100,
        changePercent: -1.9,
        unit: 'per quintal',
        market: 'Fazilka Mandi'
      },
      {
        id: 'mustard',
        name: 'Mustard / सरसों',
        price: 4650,
        change: 75,
        changePercent: 1.6,
        unit: 'per quintal',
        market: 'Patiala Mandi'
      }
    ],
    priceHistory: [
      { date: '15 Jan', price: 2100 },
      { date: '16 Jan', price: 2120 },
      { date: '17 Jan', price: 2080 },
      { date: '18 Jan', price: 2150 },
      { date: '19 Jan', price: 2180 },
      { date: '20 Jan', price: 2150 },
    ]
  });

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const getPriceChangeIcon = (change) => {
    if (change > 0) return TrendingUp;
    if (change < 0) return TrendingDown;
    return Minus;
  };

  const getPriceChangeColor = (change) => {
    if (change > 0) return '#22C55E';
    if (change < 0) return '#EF4444';
    return '#6B7280';
  };

  const selectedCropData = marketData.crops.find(crop => crop.id === selectedCrop);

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
          <Text style={styles.title}>बाज़ार दाम / Market Prices</Text>
          <View style={styles.locationInfo}>
            <MapPin size={16} color="#6B7280" />
            <Text style={styles.location}>Punjab, India</Text>
            <Calendar size={16} color="#6B7280" style={{ marginLeft: 12 }} />
            <Text style={styles.date}>Today</Text>
          </View>
        </View>

        {/* Price Summary Cards */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.summaryScroll}
          contentContainerStyle={styles.summaryContainer}
        >
          {marketData.crops.map((crop) => (
            <TouchableOpacity
              key={crop.id}
              style={[
                styles.summaryCard,
                selectedCrop === crop.id && styles.summaryCardActive
              ]}
              onPress={() => setSelectedCrop(crop.id)}
            >
              <Text style={[
                styles.cropName,
                selectedCrop === crop.id && styles.cropNameActive
              ]}>
                {crop.name}
              </Text>
              <Text style={[
                styles.cropPrice,
                selectedCrop === crop.id && styles.cropPriceActive
              ]}>
                ₹{crop.price}
              </Text>
              <View style={styles.priceChange}>
                {React.createElement(getPriceChangeIcon(crop.change), {
                  size: 16,
                  color: selectedCrop === crop.id ? '#FFFFFF' : getPriceChangeColor(crop.change)
                })}
                <Text style={[
                  styles.priceChangeText,
                  selectedCrop === crop.id 
                    ? styles.priceChangeTextActive 
                    : { color: getPriceChangeColor(crop.change) }
                ]}>
                  {crop.change > 0 ? '+' : ''}{crop.changePercent}%
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Selected Crop Details */}
        {selectedCropData && (
          <View style={styles.cropDetailsSection}>
            <Text style={styles.sectionTitle}>
              {selectedCropData.name} - Price Details
            </Text>
            
            <View style={styles.cropDetailsCard}>
              <View style={styles.priceHeader}>
                <View>
                  <Text style={styles.currentPrice}>₹{selectedCropData.price}</Text>
                  <Text style={styles.priceUnit}>{selectedCropData.unit}</Text>
                </View>
                <View style={styles.priceChangeDetail}>
                  <Text style={[
                    styles.priceChangeAmount,
                    { color: getPriceChangeColor(selectedCropData.change) }
                  ]}>
                    {selectedCropData.change > 0 ? '+' : ''}₹{selectedCropData.change}
                  </Text>
                  <Text style={[
                    styles.priceChangePercent,
                    { color: getPriceChangeColor(selectedCropData.change) }
                  ]}>
                    ({selectedCropData.change > 0 ? '+' : ''}{selectedCropData.changePercent}%)
                  </Text>
                </View>
              </View>
              
              <View style={styles.marketInfo}>
                <MapPin size={16} color="#6B7280" />
                <Text style={styles.marketName}>{selectedCropData.market}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Price Chart */}
        <View style={styles.chartSection}>
          <Text style={styles.sectionTitle}>
            Price Trend (7 days) / मूल्य रुझान (7 दिन)
          </Text>
          <PriceChart data={marketData.priceHistory} />
        </View>

        {/* Market Analysis */}
        <View style={styles.analysisSection}>
          <Text style={styles.sectionTitle}>
            Market Analysis / बाज़ार विश्लेषण
          </Text>
          <View style={styles.analysisCard}>
            <Text style={styles.analysisTitle}>
              📈 Today's Market Insights / आज की बाज़ार जानकारी
            </Text>
            <Text style={styles.analysisText}>
              • Wheat prices increased due to high demand / गेहूं की मांग के कारण कीमतें बढ़ीं{'\n'}
              • Rice prices dropped after new arrivals / नई आवक के बाद चावल की कीमतें गिरीं{'\n'}
              • Cotton market remains volatile / कपास बाज़ार अस्थिर बना हुआ है{'\n'}
              • Best selling time for sugarcane / गन्ने के लिए सर्वोत्तम बेचने का समय
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Quick Actions / त्वरित कार्य</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>🛒 Find Buyers</Text>
              <Text style={styles.quickActionTextHindi}>खरीदार खोजें</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>📱 Price Alerts</Text>
              <Text style={styles.quickActionTextHindi}>मूल्य अलर्ट</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>📊 Historical Data</Text>
              <Text style={styles.quickActionTextHindi}>ऐतिहासिक डेटा</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>🚛 Transportation</Text>
              <Text style={styles.quickActionTextHindi}>परिवहन</Text>
            </TouchableOpacity>
          </View>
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
    marginBottom: 8,
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  location: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  date: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  summaryScroll: {
    marginVertical: 10,
  },
  summaryContainer: {
    paddingHorizontal: 20,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    minWidth: 120,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryCardActive: {
    backgroundColor: '#22C55E',
  },
  cropName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  cropNameActive: {
    color: '#FFFFFF',
  },
  cropPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 4,
  },
  cropPriceActive: {
    color: '#FFFFFF',
  },
  priceChange: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  priceChangeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  priceChangeTextActive: {
    color: '#FFFFFF',
  },
  cropDetailsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  cropDetailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
  },
  priceUnit: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  priceChangeDetail: {
    alignItems: 'flex-end',
  },
  priceChangeAmount: {
    fontSize: 18,
    fontWeight: '700',
  },
  priceChangePercent: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  marketInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  marketName: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 8,
  },
  chartSection: {
    padding: 20,
  },
  analysisSection: {
    padding: 20,
  },
  analysisCard: {
    backgroundColor: '#FEF3C7',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F59E0B',
  },
  analysisTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#92400E',
    marginBottom: 12,
  },
  analysisText: {
    fontSize: 16,
    color: '#92400E',
    lineHeight: 24,
  },
  quickActionsSection: {
    padding: 20,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    backgroundColor: '#FFFFFF',
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  quickActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  quickActionTextHindi: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 4,
  },
});