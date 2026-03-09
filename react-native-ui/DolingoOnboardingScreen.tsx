import React from 'react';
import {
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const AVATARS = [
  'https://randomuser.me/api/portraits/women/44.jpg',
  'https://randomuser.me/api/portraits/men/32.jpg',
  'https://randomuser.me/api/portraits/women/65.jpg',
  'https://randomuser.me/api/portraits/men/51.jpg',
];

export const DolingoOnboardingScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.heroSection}>
        <View style={styles.phoneMock}>
          <View style={styles.appBar}>
            <View style={styles.flagBadge}>
              <Text style={styles.flag}>🇪🇸</Text>
            </View>
            <Text style={styles.appName}>Dolingo</Text>
            <View style={styles.proBadge}>
              <Text style={styles.proText}>PRO</Text>
            </View>
          </View>

          <View style={styles.chapterCard}>
            <View>
              <Text style={styles.chapterTitle}>Chapter 1</Text>
              <Text style={styles.chapterSubtitle}>Introduction to Spanish</Text>
            </View>
            <View style={styles.progressWrap}>
              <Text style={styles.progressText}>30%</Text>
            </View>
          </View>

          <View style={styles.mapArea}>
            <View style={styles.pathHorizontalTop} />
            <View style={styles.pathVerticalRight} />
            <View style={styles.pathHorizontalMiddle} />

            <View style={[styles.avatarNode, styles.nodeOne]}>
              <Image source={{ uri: AVATARS[0] }} style={styles.avatarImage} />
            </View>
            <View style={[styles.avatarNode, styles.nodeTwo]}>
              <Image source={{ uri: AVATARS[1] }} style={styles.avatarImage} />
            </View>
            <View style={[styles.avatarNode, styles.nodeThree]}>
              <Image source={{ uri: AVATARS[2] }} style={styles.avatarImage} />
            </View>
            <View style={[styles.avatarNodeLarge, styles.nodeFour]}>
              <Image source={{ uri: AVATARS[3] }} style={styles.avatarImage} />
            </View>

            <View style={styles.lockNode}>
              <Text style={styles.lockIcon}>🔒</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.welcomeTitle}>Welcome to Dolingo</Text>
        <Text style={styles.welcomeSubtitle}>
          Learn languages whenever and wherever you want. It&apos;s all in your hands!
        </Text>

        <View style={styles.pagination}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <TouchableOpacity activeOpacity={0.85} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.85} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>I Already Have an Account</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#4D4DF2',
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'center',
  },
  phoneMock: {
    width: '100%',
    maxWidth: 390,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    overflow: 'hidden',
  },
  appBar: {
    backgroundColor: '#4D4DF2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
  },
  flagBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flag: {
    fontSize: 16,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  proBadge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  proText: {
    color: '#4D4DF2',
    fontWeight: '700',
    fontSize: 12,
  },
  chapterCard: {
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#FF9F1A',
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chapterTitle: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  chapterSubtitle: {
    color: '#FFF5E8',
    marginTop: 2,
    fontSize: 12,
  },
  progressWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    color: '#505050',
    fontSize: 13,
    fontWeight: '700',
  },
  mapArea: {
    marginTop: 18,
    marginHorizontal: 18,
    marginBottom: 18,
    height: 230,
    borderRadius: 18,
    backgroundColor: '#FBFBFB',
    position: 'relative',
  },
  pathHorizontalTop: {
    position: 'absolute',
    top: 58,
    left: 66,
    right: 96,
    height: 5,
    backgroundColor: '#86C85E',
    borderRadius: 3,
  },
  pathVerticalRight: {
    position: 'absolute',
    top: 58,
    right: 95,
    width: 5,
    height: 72,
    backgroundColor: '#86C85E',
    borderRadius: 3,
  },
  pathHorizontalMiddle: {
    position: 'absolute',
    top: 128,
    left: 78,
    right: 95,
    height: 5,
    backgroundColor: '#86C85E',
    borderRadius: 3,
  },
  avatarNode: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#DCF0C9',
    padding: 4,
    position: 'absolute',
  },
  avatarNodeLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#E5E7FF',
    borderWidth: 3,
    borderColor: '#595DFF',
    padding: 4,
    position: 'absolute',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
  },
  nodeOne: {
    top: 30,
    left: 18,
  },
  nodeTwo: {
    top: 30,
    left: 114,
  },
  nodeThree: {
    top: 102,
    right: 52,
  },
  nodeFour: {
    top: 118,
    left: 30,
  },
  lockNode: {
    position: 'absolute',
    bottom: 22,
    left: '50%',
    marginLeft: -26,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#ECECEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    fontSize: 19,
  },
  bottomSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginTop: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  welcomeTitle: {
    textAlign: 'center',
    fontWeight: '800',
    fontSize: 36,
    color: '#1B1B1D',
  },
  welcomeSubtitle: {
    marginTop: 16,
    textAlign: 'center',
    color: '#787883',
    fontSize: 20,
    lineHeight: 30,
  },
  pagination: {
    marginTop: 28,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D8D8E8',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 28,
    borderRadius: 5,
    backgroundColor: '#4D4DF2',
  },
  primaryButton: {
    marginTop: 30,
    backgroundColor: '#4D4DF2',
    borderRadius: 999,
    paddingVertical: 17,
    alignItems: 'center',
    shadowColor: '#2828A8',
    shadowOpacity: 0.28,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 20,
  },
  secondaryButton: {
    marginTop: 14,
    borderRadius: 999,
    paddingVertical: 17,
    alignItems: 'center',
    backgroundColor: '#EEF0FF',
  },
  secondaryButtonText: {
    color: '#4D4DF2',
    fontWeight: '700',
    fontSize: 20,
  },
});

export default DolingoOnboardingScreen;
