import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

// For MVP, we only have Gurugram. This list will grow.
const CITIES = [
  { 
    id: 'gurugram',
    name: 'Gurugram', 
    state: 'Haryana',
    population: 1514432,  // Approximate
    hasData: true,
  },
  // Future cities will be added here
  {
    id: 'delhi',
    name: 'Delhi',
    state: 'Delhi',
    population: 32900000,
    hasData: false, // Coming soon
  },
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    population: 20400000,
    hasData: false,
  },
];

// Sort by population (largest first)
const SORTED_CITIES = [...CITIES].sort((a, b) => b.population - a.population);

export default function CitySelectionScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCities = SORTED_CITIES.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCityPress = (city) => {
    if (!city.hasData) {
      alert('Coming Soon', `${city.name} data is being collected. Stay tuned!`);
      return;
    }
    
    navigation.navigate('AreaSelection', { city });
  };

  const renderCityCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.cityCard, !item.hasData && styles.cityCardDisabled]}
      onPress={() => handleCityPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cityCardContent}>
        <View>
          <Text style={styles.cityName}>{item.name}</Text>
          <Text style={styles.cityState}>{item.state}</Text>
        </View>
        {!item.hasData && (
          <View style={styles.comingSoonBadge}>
            <Text style={styles.comingSoonText}>Coming Soon</Text>
          </View>
        )}
        {item.hasData && (
          <Text style={styles.arrow}>→</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Find your government, fast</Text>
          <Text style={styles.subtitle}>Select your city to get started</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search cities..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={COLORS.textSecondary}
          />
        </View>

        {/* Cities List */}
        <FlatList
          data={filteredCities}
          renderItem={renderCityCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Disclaimer Footer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            Information aggregated from official government websites.
          </Text>
          <Text style={styles.disclaimerText}>
            We are not affiliated with any government body.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
  },
  header: {
    padding: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
  searchContainer: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  searchInput: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    fontSize: FONT_SIZES.base,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  cityCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  cityCardDisabled: {
    opacity: 0.6,
  },
  cityCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cityName: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  cityState: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  arrow: {
    fontSize: FONT_SIZES['2xl'],
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  comingSoonBadge: {
    backgroundColor: COLORS.warning + '20',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
  },
  comingSoonText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.warning,
    fontWeight: '600',
  },
  disclaimer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  disclaimerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
});
