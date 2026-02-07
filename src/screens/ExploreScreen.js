import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import gurugram from '../data/gurugram.json';

export default function ExploreScreen({ route }) {
  const { city } = route.params;
  const [expandedDepartment, setExpandedDepartment] = useState(null);

  const departments = gurugram.departments || [];
  const wards = gurugram.wards || [];

  const toggleDepartment = (deptName) => {
    setExpandedDepartment(expandedDepartment === deptName ? null : deptName);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Explore {city.name}</Text>
          <Text style={styles.subtitle}>Browse all departments, officers, and wards</Text>
        </View>

        {/* Departments Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏢 DEPARTMENTS</Text>
          {departments.map((dept, index) => (
            <View key={index} style={styles.card}>
              <TouchableOpacity
                style={styles.deptHeader}
                onPress={() => toggleDepartment(dept.name)}
              >
                <View style={styles.deptInfo}>
                  <Text style={styles.deptName}>{dept.name}</Text>
                  {dept.issues_handled && dept.issues_handled.length > 0 && (
                    <Text style={styles.deptIssues}>
                      Handles: {dept.issues_handled.slice(0, 3).join(', ')}
                      {dept.issues_handled.length > 3 && '...'}
                    </Text>
                  )}
                </View>
                <Text style={styles.expandIcon}>
                  {expandedDepartment === dept.name ? '▼' : '▶'}
                </Text>
              </TouchableOpacity>

              {expandedDepartment === dept.name && dept.officials && (
                <View style={styles.officialsList}>
                  {dept.officials.map((official, idx) => (
                    <View key={idx} style={styles.officialCard}>
                      <Text style={styles.officialName}>{official.name}</Text>
                      <Text style={styles.officialDesignation}>{official.designation}</Text>
                      {official.email && (
                        <Text style={styles.officialContact}>📧 {official.email}</Text>
                      )}
                      {official.phone && (
                        <Text style={styles.officialContact}>📞 {official.phone}</Text>
                      )}
                    </View>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        {/* Wards Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📍 WARDS ({wards.length} total)</Text>
          <View style={styles.card}>
            <Text style={styles.wardsInfo}>
              {city.name} is divided into {wards.length} wards, each with an elected councilor
              responsible for local civic issues.
            </Text>
          </View>
          <View style={styles.wardsGrid}>
            {wards.slice(0, 10).map((ward, index) => (
              <View key={index} style={styles.wardBadge}>
                <Text style={styles.wardBadgeText}>Ward {ward.ward_number}</Text>
              </View>
            ))}
            {wards.length > 10 && (
              <View style={[styles.wardBadge, styles.wardBadgeMore]}>
                <Text style={styles.wardBadgeText}>+{wards.length - 10} more</Text>
              </View>
            )}
          </View>
        </View>

        {/* Jurisdiction Info */}
        {gurugram.jurisdiction && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>ℹ️ JURISDICTION INFO</Text>
            <View style={styles.card}>
              <View style={styles.jurisdictionItem}>
                <Text style={styles.jurisdictionTitle}>MCG (Municipal Corporation)</Text>
                <Text style={styles.jurisdictionDesc}>
                  Handles: {gurugram.jurisdiction.mcg.handles.join(', ')}
                </Text>
              </View>
              <View style={[styles.jurisdictionItem, { borderTopWidth: 1, borderTopColor: COLORS.border }]}>
                <Text style={styles.jurisdictionTitle}>GMDA (Development Authority)</Text>
                <Text style={styles.jurisdictionDesc}>
                  Handles: {gurugram.jurisdiction.gmda.handles.join(', ')}
                </Text>
              </View>
              {gurugram.jurisdiction.jurisdiction_note && (
                <View style={[styles.jurisdictionItem, { borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: COLORS.warning + '10' }]}>
                  <Text style={styles.jurisdictionNote}>
                    💡 {gurugram.jurisdiction.jurisdiction_note}
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Footer Info */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            This information is aggregated from official government websites for easier access.
            For the most current information, always refer to official portals.
          </Text>
        </View>
      </ScrollView>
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
  section: {
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
    overflow: 'hidden',
  },
  deptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  deptInfo: {
    flex: 1,
  },
  deptName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  deptIssues: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
  },
  expandIcon: {
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: SPACING.md,
  },
  officialsList: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },
  officialCard: {
    padding: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  officialName: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  officialDesignation: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  officialContact: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    marginTop: 2,
  },
  wardsInfo: {
    fontSize: FONT_SIZES.base,
    color: COLORS.text,
    padding: SPACING.lg,
    lineHeight: 22,
  },
  wardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  wardBadge: {
    backgroundColor: COLORS.primary + '15',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  wardBadgeMore: {
    backgroundColor: COLORS.accent + '15',
  },
  wardBadgeText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: '600',
  },
  jurisdictionItem: {
    padding: SPACING.lg,
  },
  jurisdictionTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  jurisdictionDesc: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  jurisdictionNote: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 20,
  },
  footer: {
    padding: SPACING.lg,
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  footerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 16,
    textAlign: 'center',
  },
});
