import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function ContactDisplayScreen({ route }) {
  const { city, ward, issue } = route.params;
  const [showEscalation, setShowEscalation] = useState(false);

  const handleCall = (phone) => {
    Linking.openURL(`tel:${phone}`);
  };

  const handleEmail = (email) => {
    Linking.openURL(`mailto:${email}`);
  };

  const handleWhatsApp = (phone) => {
    // Remove any spaces, dashes, or special characters
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    Linking.openURL(`whatsapp://send?phone=${cleanPhone}`);
  };

  const handleWebsite = (url) => {
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.issueTitle}>
            {issue.issue.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </Text>
          {ward && (
            <Text style={styles.wardInfo}>Ward {ward.ward_number}</Text>
          )}
        </View>

        {/* Primary Contact Card */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Primary Contact</Text>
          <View style={styles.card}>
            {issue.primary_channel?.phone && (
              <TouchableOpacity
                style={styles.contactRow}
                onPress={() => handleCall(issue.primary_channel.phone)}
              >
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>📞</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Phone</Text>
                  <Text style={styles.contactValue}>{issue.primary_channel.phone}</Text>
                  {issue.primary_channel.hours && (
                    <Text style={styles.contactHours}>{issue.primary_channel.hours}</Text>
                  )}
                </View>
                <Text style={styles.actionIcon}>→</Text>
              </TouchableOpacity>
            )}

            {issue.primary_channel?.email && (
              <TouchableOpacity
                style={styles.contactRow}
                onPress={() => handleEmail(issue.primary_channel.email)}
              >
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>📧</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Email</Text>
                  <Text style={styles.contactValue}>{issue.primary_channel.email}</Text>
                </View>
                <Text style={styles.actionIcon}>→</Text>
              </TouchableOpacity>
            )}

            {issue.primary_channel?.whatsapp && (
              <TouchableOpacity
                style={styles.contactRow}
                onPress={() => handleWhatsApp(issue.primary_channel.whatsapp)}
              >
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>💬</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>WhatsApp</Text>
                  <Text style={styles.contactValue}>{issue.primary_channel.whatsapp}</Text>
                </View>
                <Text style={styles.actionIcon}>→</Text>
              </TouchableOpacity>
            )}

            {issue.primary_channel?.department && (
              <View style={[styles.contactRow, styles.infoRow]}>
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>🏢</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Department</Text>
                  <Text style={styles.contactValue}>{issue.primary_channel.department}</Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Responsible Officer (if available) */}
        {issue.responsible_officer && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Responsible Officer</Text>
            <View style={styles.card}>
              <View style={[styles.contactRow, styles.infoRow]}>
                <View style={styles.contactIcon}>
                  <Text style={styles.iconText}>👤</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactValue}>{issue.responsible_officer.role}</Text>
                  {issue.responsible_officer.email && (
                    <Text style={styles.contactLabel}>{issue.responsible_officer.email}</Text>
                  )}
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Escalation Path */}
        {issue.escalation && issue.escalation.length > 0 && (
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.escalationHeader}
              onPress={() => setShowEscalation(!showEscalation)}
            >
              <Text style={styles.sectionTitle}>What if they don't respond?</Text>
              <Text style={styles.toggleIcon}>{showEscalation ? '▼' : '▶'}</Text>
            </TouchableOpacity>

            {showEscalation && (
              <View style={styles.card}>
                <Text style={styles.escalationIntro}>
                  If you don't get a response, escalate to:
                </Text>
                {issue.escalation.map((level, index) => (
                  <View key={index} style={styles.escalationLevel}>
                    <View style={styles.levelBadge}>
                      <Text style={styles.levelNumber}>{level.level}</Text>
                    </View>
                    <View style={styles.levelInfo}>
                      <Text style={styles.levelRole}>{level.role}</Text>
                      {level.email && (
                        <TouchableOpacity onPress={() => handleEmail(level.email)}>
                          <Text style={styles.levelContact}>{level.email}</Text>
                        </TouchableOpacity>
                      )}
                      {level.phone && (
                        <TouchableOpacity onPress={() => handleCall(level.phone)}>
                          <Text style={styles.levelContact}>{level.phone}</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Notes/Tips */}
        {issue.notes && (
          <View style={styles.section}>
            <View style={[styles.card, styles.notesCard]}>
              <Text style={styles.notesIcon}>💡</Text>
              <Text style={styles.notesText}>{issue.notes}</Text>
            </View>
          </View>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ This information was last verified on {issue.primary_channel?.last_verified || 'N/A'}.
          </Text>
          <Text style={styles.disclaimerText}>
            For most current details, visit the official portal.
          </Text>
          {issue.primary_channel?.source && (
            <TouchableOpacity
              style={styles.sourceButton}
              onPress={() => handleWebsite(issue.primary_channel.source)}
            >
              <Text style={styles.sourceButtonText}>🔗 Visit Official Website</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Legal Disclaimer */}
        <View style={styles.legalDisclaimer}>
          <Text style={styles.legalText}>
            Information aggregated from official government websites.
            We are not affiliated with any government body and are not responsible
            for complaint collection or resolution.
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
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
  },
  issueTitle: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: 'bold',
    color: COLORS.card,
    marginBottom: SPACING.xs,
  },
  wardInfo: {
    fontSize: FONT_SIZES.base,
    color: COLORS.card + 'CC',
  },
  section: {
    padding: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.md,
    overflow: 'hidden',
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoRow: {
    borderBottomWidth: 0,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  iconText: {
    fontSize: FONT_SIZES.xl,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
  },
  contactHours: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  actionIcon: {
    fontSize: FONT_SIZES.xl,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginLeft: SPACING.sm,
  },
  escalationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  toggleIcon: {
    fontSize: FONT_SIZES.base,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  escalationIntro: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textSecondary,
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  escalationLevel: {
    flexDirection: 'row',
    padding: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  levelBadge: {
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  levelNumber: {
    fontSize: FONT_SIZES.base,
    fontWeight: 'bold',
    color: COLORS.card,
  },
  levelInfo: {
    flex: 1,
  },
  levelRole: {
    fontSize: FONT_SIZES.base,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  levelContact: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    marginTop: 2,
  },
  notesCard: {
    flexDirection: 'row',
    padding: SPACING.lg,
    backgroundColor: COLORS.primary + '10',
  },
  notesIcon: {
    fontSize: FONT_SIZES.xl,
    marginRight: SPACING.md,
  },
  notesText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 20,
  },
  disclaimer: {
    margin: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.warning + '15',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
    borderRadius: BORDER_RADIUS.md,
  },
  disclaimerText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.text,
    lineHeight: 16,
    marginBottom: SPACING.xs,
  },
  sourceButton: {
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  sourceButtonText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  legalDisclaimer: {
    margin: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  legalText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    lineHeight: 16,
    textAlign: 'center',
  },
});
