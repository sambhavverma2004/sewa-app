import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, Upload, Scan, TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Info } from 'lucide-react-native';

export default function PestDetectionScreen() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleCameraCapture = () => {
    Alert.alert(
      'कैमरा / Camera',
      'Open camera to capture crop image / फसल की तस्वीर लेने के लिए कैमरा खोलें',
      [
        { text: 'Cancel / रद्द करें', style: 'cancel' },
        { text: 'Open Camera / कैमरा खोलें', onPress: simulateImageCapture }
      ]
    );
  };

  const handleImageUpload = () => {
    Alert.alert(
      'अपलोड / Upload',
      'Select image from gallery / गैलरी से तस्वीर चुनें',
      [
        { text: 'Cancel / रद्द करें', style: 'cancel' },
        { text: 'Select Image / तस्वीर चुनें', onPress: simulateImageCapture }
      ]
    );
  };

  const simulateImageCapture = () => {
    setSelectedImage('https://images.pexels.com/photos/1459339/pexels-photo-1459339.jpeg');
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult({
        disease: 'Leaf Spot',
        diseaseHindi: 'पत्ती धब्बा रोग',
        confidence: 85,
        severity: 'moderate',
        treatment: {
          english: 'Apply copper-based fungicide every 7-10 days. Remove affected leaves immediately.',
          hindi: 'तांबा आधारित कवकनाशी का प्रयोग करें। प्रभावित पत्तियों को तुरंत हटा दें।'
        },
        prevention: {
          english: 'Ensure proper spacing between plants and avoid overhead watering.',
          hindi: 'पौधों के बीच उचित दूरी रखें और ऊपर से पानी डालने से बचें।'
        }
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>कीट और रोग पहचान / Pest & Disease Detection</Text>
          <Text style={styles.subtitle}>AI-powered crop analysis / AI से फसल विश्लेषण</Text>
        </View>

        {/* Upload Options */}
        <View style={styles.uploadSection}>
          <Text style={styles.sectionTitle}>Upload Crop Image / फसल की तस्वीर अपलोड करें</Text>
          
          <View style={styles.uploadOptions}>
            <TouchableOpacity 
              style={styles.uploadButton}
              onPress={handleCameraCapture}
            >
              <Camera size={32} color="#FFFFFF" />
              <Text style={styles.uploadButtonText}>Take Photo</Text>
              <Text style={styles.uploadButtonTextHindi}>तस्वीर लें</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.uploadButton, styles.uploadButtonSecondary]}
              onPress={handleImageUpload}
            >
              <Upload size={32} color="#22C55E" />
              <Text style={[styles.uploadButtonText, { color: '#22C55E' }]}>Upload Image</Text>
              <Text style={[styles.uploadButtonTextHindi, { color: '#22C55E' }]}>तस्वीर अपलोड करें</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Selected Image */}
        {selectedImage && (
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>Selected Image / चुनी गई तस्वीर</Text>
            <Image source={{ uri: selectedImage }} style={styles.selectedImage} />
            
            {isAnalyzing && (
              <View style={styles.analyzingSection}>
                <Scan size={24} color="#3B82F6" />
                <Text style={styles.analyzingText}>
                  Analyzing image... / तस्वीर का विश्लेषण हो रहा है...
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Analysis Results */}
        {analysisResult && !isAnalyzing && (
          <View style={styles.resultsSection}>
            <Text style={styles.sectionTitle}>Analysis Results / विश्लेषण परिणाम</Text>
            
            <View style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <AlertTriangle size={24} color="#EF4444" />
                <View style={styles.resultHeaderText}>
                  <Text style={styles.resultDisease}>{analysisResult.disease}</Text>
                  <Text style={styles.resultDiseaseHindi}>{analysisResult.diseaseHindi}</Text>
                </View>
                <View style={styles.confidenceBadge}>
                  <Text style={styles.confidenceText}>{analysisResult.confidence}%</Text>
                </View>
              </View>
              
              <View style={styles.severityIndicator}>
                <Text style={styles.severityLabel}>Severity / गंभीरता:</Text>
                <View style={[
                  styles.severityBadge, 
                  { backgroundColor: analysisResult.severity === 'moderate' ? '#F59E0B' : '#EF4444' }
                ]}>
                  <Text style={styles.severityText}>
                    {analysisResult.severity === 'moderate' ? 'Moderate / मध्यम' : 'High / उच्च'}
                  </Text>
                </View>
              </View>
              
              <View style={styles.treatmentSection}>
                <Text style={styles.treatmentTitle}>
                  <CheckCircle size={16} color="#22C55E" /> Treatment / उपचार
                </Text>
                <Text style={styles.treatmentText}>{analysisResult.treatment.english}</Text>
                <Text style={styles.treatmentTextHindi}>{analysisResult.treatment.hindi}</Text>
              </View>
              
              <View style={styles.preventionSection}>
                <Text style={styles.preventionTitle}>
                  <Info size={16} color="#3B82F6" /> Prevention / बचाव
                </Text>
                <Text style={styles.preventionText}>{analysisResult.prevention.english}</Text>
                <Text style={styles.preventionTextHindi}>{analysisResult.prevention.hindi}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Tips */}
        <View style={styles.tipsSection}>
          <Text style={styles.sectionTitle}>Photography Tips / फोटो लेने के सुझाव</Text>
          <View style={styles.tipsCard}>
            <Text style={styles.tipsText}>
              📸 Take clear, close-up photos of affected plant parts{'\n'}
              📸 प्रभावित पौधे के हिस्सों की स्पष्ट, करीबी तस्वीरें लें{'\n\n'}
              ☀️ Use natural lighting for best results{'\n'}
              ☀️ बेहतर परिणामों के लिए प्राकृतिक प्रकाश का उपयोग करें{'\n\n'}
              🌿 Include both healthy and affected areas{'\n'}
              🌿 स्वस्थ और प्रभावित दोनों क्षेत्रों को शामिल करें
            </Text>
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  uploadSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
  },
  uploadOptions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  uploadButton: {
    flex: 1,
    backgroundColor: '#22C55E',
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  uploadButtonSecondary: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#22C55E',
  },
  uploadButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
    marginTop: 8,
  },
  uploadButtonTextHindi: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 4,
  },
  imageSection: {
    padding: 20,
  },
  selectedImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  analyzingSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#EBF8FF',
    borderRadius: 12,
  },
  analyzingText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#3B82F6',
    fontWeight: '600',
  },
  resultsSection: {
    padding: 20,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultHeaderText: {
    flex: 1,
    marginLeft: 12,
  },
  resultDisease: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  resultDiseaseHindi: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 2,
  },
  confidenceBadge: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  confidenceText: {
    color: '#DC2626',
    fontWeight: '600',
    fontSize: 14,
  },
  severityIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  severityLabel: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 12,
  },
  severityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  severityText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  treatmentSection: {
    marginBottom: 20,
  },
  treatmentTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#22C55E',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  treatmentText: {
    fontSize: 16,
    color: '#1F2937',
    lineHeight: 24,
    marginBottom: 4,
  },
  treatmentTextHindi: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  preventionSection: {
    marginBottom: 20,
  },
  preventionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  preventionText: {
    fontSize: 16,
    color: '#1F2937',
    lineHeight: 24,
    marginBottom: 4,
  },
  preventionTextHindi: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  tipsSection: {
    padding: 20,
  },
  tipsCard: {
    backgroundColor: '#F0FDF4',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#22C55E',
  },
  tipsText: {
    fontSize: 16,
    color: '#166534',
    lineHeight: 24,
  },
});