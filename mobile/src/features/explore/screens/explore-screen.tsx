import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, PageMargin, Spacing } from '@/constants/theme';

/** Placeholder until the team decides what this tab is for. */
export function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="title" accessibilityRole="header">
          Explore
        </ThemedText>
        <ThemedText themeColor="textSecondary">There is nothing here yet.</ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    maxWidth: MaxContentWidth,
    gap: Spacing.two,
    paddingHorizontal: PageMargin,
    paddingTop: Spacing.six,
    paddingBottom: BottomTabInset + Spacing.three,
  },
});
