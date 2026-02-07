import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import gurugram from '../data/gurugram.json';

// Icon mapping for different issue types
const ISSUE_ICONS = {
  garbage_collection: '🗑️',
  pothole_internal_roads: '🕳️',
  pothole_main_roads: '🛣️',
  sewage_drainage: '🚰',
  water_supply: '💧',
  streetlights: '💡',
  sewer_septic_tank_safety: '⚠️',
  default: '📋',
};

export default function IssueCategoryScreen({ route, navigation }) {
  const { city, ward } = route.params;

  // Get issue categories from Gurugram data
  const issueCategories = gurugram.issue_categories || [];

  const handleIssuePress = (issue) => {
    navigation.navigate('ContactDisplay', { city, ward, issue });
  };

  const renderIssueCard = ({ item }) => {
    const icon = ISSUE_ICONS[item.issue] || ISSUE_ICONS.default;
    const title = item.issue
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    return (
      <TouchableOpacity
        style={styles.issueCard}
        onPress={() => handleIssuePress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.issueCardContent}>
          <View style={styles.issueInfo}>
            <Text style={styles.issueIcon}>{icon}</Text>
            <View style={styles.issueText}>
              <Text style={styles.issueTitle}>{title}</Text>
              {item.jurisdiction && (
                <Text style={styles.jurisdiction}>
                  {item.jurisdiction === 'MCG' ? 'Municipal Corporation' : 'GMDA'}
                </Text>
              )}
            </View>
          </View>
          <Text style={styles.arrow}>→</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>What do you need help with?</Text>
          {ward && (
            <Text style={styles.subtitle}>Ward {ward.ward_number}</Text>
          )}
          {!ward && (
            <Text style={styles.subtitle}>City-wide services</Text>
          )}
        </View>

        {/* Issues List */}
        <FlatList
          data={issueCategories}
          renderItem={renderIssueCard}
          keyExtractor={(item) => item.issue}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            💡 <Text style={styles.infoBold}>Tip:</Text> Select the issue that best matches your problem. We'll show you exactly who to contact.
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
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.base,
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  issueCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.md,
  },
  issueCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  issueInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  issueIcon: {
    fontSize: FONT_SIZES['3xl'],
    marginRight: SPACING.md,
  },
  issueText: {
    flex: 1,
  },
  issueTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  jurisdiction: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  arrow: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: SPACING.md,
  },
  infoBox: {
    backgroundColor: COLORS.primary + '15',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    padding: SPACING.md,
    margin: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
  },
  infoText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 20,
  },
  infoBold: {
    fontWeight: '600',
  },
});
