import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandGroup}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.locationBadge}>
              <Text style={styles.locationLabel}>CAMPUS</Text>
              <Text style={styles.locationText}>North Quad</Text>
            </View>
          </View>

          <View style={styles.campusSubRow}>
            <Text style={styles.campusHours}>Open today · 8:00 AM – 9:00 PM</Text>
            <Text style={styles.campusPickup}>Student Union Desk</Text>
          </View>
        </View>

        {/* Search Area */}
        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>Find essentials</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles, study gear..."
            placeholderTextColor="#7A869A"
            returnKeyType="search"
          />
        </View>

        {/* Shop by Category Section */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Browse everyday campus essentials curated for lectures, late-night
            study sessions, and dorm life. Explore stationery, snacks, study
            gear, reusable bottles, and room essentials.
          </Text>

          <View style={styles.highlightBox}>
            <Text style={styles.highlightTitle}>Campus Favorites</Text>
            <Text style={styles.highlightBody}>
              Stationery · Snacks · Study Gear · Bottles · Room Essentials
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#162447',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    backgroundColor: '#162447',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 22,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandGroup: {
    flex: 1,
    paddingRight: 12,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    marginTop: 4,
    fontSize: 14,
    color: '#D6DFEF',
  },
  locationBadge: {
    backgroundColor: '#23355E',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: '#364D80',
  },
  locationLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#F0B45B',
    letterSpacing: 0.8,
  },
  locationText: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  campusSubRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#293D6B',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  campusHours: {
    fontSize: 12,
    color: '#C5D1E6',
  },
  campusPickup: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F0B45B',
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  searchLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#34425E',
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8E0EE',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#162447',
  },
  categorySection: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#162447',
    marginBottom: 8,
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4B5875',
  },
  highlightBox: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1E7F2',
  },
  highlightTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#162447',
    marginBottom: 6,
  },
  highlightBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#52607A',
  },
});
