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
import gurugram from '../data/gurugram.json';

export default function AreaSelectionScreen({ route, navigation }) {
  const { city } = route.params;
  const [searchQuery, setSearchQuery] = useState('');

  // Extract wards from Gurugram data
  const wards = gurugram.wards || [];

  const filteredWards = wards.filter(ward =>
    ward.ward_number.toString().includes(searchQuery) ||
    ward.councilor_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleWardPress = (ward) => {
    navigation.navigate('IssueCategory', { city, ward });
  };

  const handleShowAllPress = () => {
    navigation.navigate('IssueCategory', { city, ward: null });
  };

  const handleExplorePress = () => {
    navigation.navigate('Explore', { city });
  };

  const renderWardCard = ({ item }) => (
    <TouchableOpacity
      style={styles.wardCard}
      onPress={() => handleWardPress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.wardCardContent}>
        <View style={styles.wardInfo}>
          <Text style={styles.wardNumber}>Ward {item.ward_number}</Text>
          <Text style={styles.councilor}>Councilor: {item.councilor_name}</Text>
          {item.sectors && item.sectors.length > 0 && (
            <Text style={styles.sectors}>
              Sectors: {item.sectors.join(', ')}
            </Text>
          )}
        </View>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Where in {city.name}?</Text>
          <Text style={styles.subtitle}>Select your ward or area</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.primaryAction]}
            onPress={handleShowAllPress}
          >
            <Text style={styles.primaryActionText}>Show City-Wide Contacts</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryAction]}
            onPress={handleExplorePress}
          >
            <Text style={styles.secondaryActionText}>Explore All Departments</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search ward number or councilor..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={COLORS.textSecondary}
            keyboardType="numeric"
          />
        </View>

        {/* Wards List */}
        <Text style={styles.sectionTitle}>Or select your ward:</Text>
        <FlatList
          data={filteredWards}
          renderItem={renderWardCard}
          keyExtractor={(item) => item.ward_number.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No wards found</Text>
            </View>
          }
        />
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
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
  quickActions: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  actionButton: {
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.sm,
    ...SHADOWS.md,
  },
  primaryAction: {
    backgroundColor: COLORS.primary,
  },
  secondaryAction: {
    backgroundColor: COLORS.card,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  primaryActionText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.card,
    textAlign: 'center',
  },
  secondaryActionText: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.primary,
    textAlign: 'center',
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
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  wardCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  wardCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wardInfo: {
    flex: 1,
  },
  wardNumber: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  councilor: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  sectors: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
  },
  arrow: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: SPACING.md,
  },
  emptyState: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
});
