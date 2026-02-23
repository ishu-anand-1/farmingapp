import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';

const { height, width } = Dimensions.get('window');

const videos = [
  require('../../assets/videos/soilvideo1.mp4'),
  require('../../assets/videos/farmingvideo2.mp4'),
  require('../../assets/videos/farming3.mp4'),
];

const translations: any = {
  english: {
    title: "Smarter Farming",
    subtitle: "Higher Yields",
    desc: "AI-powered crop protection & soil intelligence platform.",
    impact1: "Early Disease Detection",
    impact2: "Soil Health Intelligence",
    impact3: "Smart Crop Recommendations",
    start: "Start Farming Smart",
    loginTitle: "Farmer Registration",
    mobile: "Mobile Number",
    state: "State",
    crop: "Primary Crop",
    land: "Land Size (Acres)",
    register: "Continue to Dashboard",
  },
  hindi: {
    title: "स्मार्ट खेती",
    subtitle: "अधिक उत्पादन",
    desc: "एआई आधारित फसल सुरक्षा और मिट्टी की जानकारी।",
    impact1: "रोग की शुरुआती पहचान",
    impact2: "मिट्टी की जांच",
    impact3: "स्मार्ट फसल सुझाव",
    start: "स्मार्ट खेती शुरू करें",
    loginTitle: "किसान पंजीकरण",
    mobile: "मोबाइल नंबर",
    state: "राज्य",
    crop: "मुख्य फसल",
    land: "भूमि का आकार (एकड़)",
    register: "डैशबोर्ड पर जाएं",
  },
  odia: {
    title: "ସ୍ମାର୍ଟ ଚାଷ",
    subtitle: "ଅଧିକ ଉତ୍ପାଦନ",
    desc: "ଏଆଇ ଭିତ୍ତିକ ଫସଲ ସୁରକ୍ଷା ଓ ମାଟି ସୂଚନା।",
    impact1: "ରୋଗ ଶୀଘ୍ର ଚିହ୍ନଟ",
    impact2: "ମାଟି ସ୍ୱାସ୍ଥ୍ୟ ଯାଞ୍ଚ",
    impact3: "ସ୍ମାର୍ଟ ଫସଲ ପରାମର୍ଶ",
    start: "ସ୍ମାର୍ଟ ଚାଷ ଆରମ୍ଭ କରନ୍ତୁ",
    loginTitle: "କୃଷକ ପଞ୍ଜିକରଣ",
    mobile: "ମୋବାଇଲ୍ ନମ୍ବର",
    state: "ରାଜ୍ୟ",
    crop: "ମୁଖ୍ୟ ଫସଲ",
    land: "ଜମିର ଆକାର (ଏକର)",
    register: "ଡ୍ୟାଶବୋର୍ଡକୁ ଯାଆନ୍ତୁ",
  },
  marathi: {
    title: "स्मार्ट शेती",
    subtitle: "जास्त उत्पन्न",
    desc: "एआय आधारित पीक संरक्षण आणि माती माहिती.",
    impact1: "लवकर रोग ओळख",
    impact2: "माती तपासणी",
    impact3: "स्मार्ट पीक सल्ला",
    start: "स्मार्ट शेती सुरू करा",
    loginTitle: "शेतकरी नोंदणी",
    mobile: "मोबाईल नंबर",
    state: "राज्य",
    crop: "मुख्य पीक",
    land: "जमिनीचे क्षेत्र (एकर)",
    register: "डॅशबोर्डवर जा",
  },
};

export default function IntroScreen({ navigation }: any) {
  const videoRef = useRef<Video>(null);
  const [videoIndex, setVideoIndex] = useState(0);
  const [showAuth, setShowAuth] = useState(false);
  const [language, setLanguage] = useState('english');

  const t = translations[language];

  const handlePlaybackStatusUpdate = (status: any) => {
    if (status.didJustFinish) {
      setVideoIndex((prev) => (prev + 1) % videos.length);
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Video */}
      <Video
        ref={videoRef}
        source={videos[videoIndex]}
        style={styles.video}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping={false}
        isMuted
        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
        key={videoIndex}
      />

      <View style={styles.overlay} />

      {/* Language Selector */}
      <View style={styles.langContainer}>
        {['english', 'hindi', 'odia', 'marathi'].map((lang) => (
          <TouchableOpacity
            key={lang}
            onPress={() => setLanguage(lang)}
            style={[
              styles.langButton,
              language === lang && styles.activeLang,
            ]}
          >
            <Text style={styles.langText}>
              {lang.slice(0, 2).toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {!showAuth ? (
        <View style={styles.center}>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
          <Text style={styles.desc}>{t.desc}</Text>

          <View style={styles.featuresBox}>
            <Text style={styles.feature}>✔ {t.impact1}</Text>
            <Text style={styles.feature}>✔ {t.impact2}</Text>
            <Text style={styles.feature}>✔ {t.impact3}</Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setShowAuth(true)}
          >
            <Text style={styles.buttonText}>{t.start}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.authContainer}>
          <View style={styles.glassCard}>
            <Text style={styles.authTitle}>{t.loginTitle}</Text>

            <TextInput
              placeholder={t.mobile}
              placeholderTextColor="#ccc"
              style={styles.input}
              keyboardType="phone-pad"
            />

            <TextInput
              placeholder={t.state}
              placeholderTextColor="#ccc"
              style={styles.input}
            />

            <TextInput
              placeholder={t.crop}
              placeholderTextColor="#ccc"
              style={styles.input}
            />

            <TextInput
              placeholder={t.land}
              placeholderTextColor="#ccc"
              style={styles.input}
              keyboardType="numeric"
            />

            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.replace("MainApp", { screen: "Dashboard" })}
            >
              <Text style={styles.buttonText}>{t.register}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowAuth(false)}>
              <Text style={styles.back}>Back</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  video: { position: 'absolute', width, height },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },

  langContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    flexDirection: 'row',
  },

  langButton: {
    marginLeft: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  activeLang: {
    backgroundColor: '#2E7D32',
  },

  langText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: 'white',
  },

  subtitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#A5D6A7',
  },

  desc: {
    fontSize: 16,
    color: '#ddd',
    marginVertical: 20,
  },

  featuresBox: {
    marginBottom: 20,
  },

  feature: {
    fontSize: 16,
    color: '#A5D6A7',
    marginBottom: 6,
  },

  button: {
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },

  authContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  glassCard: {
    width: '85%',
    padding: 25,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },

  authTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 15,
    padding: 12,
    color: 'white',
    marginBottom: 12,
  },

  back: {
    textAlign: 'center',
    color: '#A5D6A7',
    marginTop: 15,
  },
});