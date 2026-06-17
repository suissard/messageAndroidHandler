import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Switch, NativeModules } from 'react-native';
import { useAppStore } from '../store/useAppStore';

const { AutoResponderNative } = NativeModules;

export const OnboardingWizard = () => {
  const completeOnboarding = useAppStore(state => state.completeOnboarding);
  const [step, setStep] = useState(1);

  const requestNotificationAccess = () => {
    if (AutoResponderNative) {
      AutoResponderNative.openNotificationSettings();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to AI AutoResponder</Text>

      {step === 1 && (
        <View style={styles.stepContainer}>
          <Text style={styles.text}>Step 1: Grant Notification Access</Text>
          <Text style={styles.subtext}>We need this to read incoming messages and reply automatically.</Text>
          <Button title="Open Settings" onPress={requestNotificationAccess} />
          <Button title="Next" onPress={() => setStep(2)} />
        </View>
      )}

      {step === 2 && (
        <View style={styles.stepContainer}>
          <Text style={styles.text}>Step 2: Configure Unknown Contacts</Text>
          <Text style={styles.subtext}>What should we do when an unknown number messages you?</Text>
          {/* Simple placeholder for picker/selector */}
          <Button title="Set to Semi-Auto" onPress={() => {}} />
          <Button title="Next" onPress={() => setStep(3)} />
        </View>
      )}

      {step === 3 && (
        <View style={styles.stepContainer}>
          <Text style={styles.text}>Step 3: Setup Active Hours</Text>
          <Text style={styles.subtext}>Set the time range when the AI should be active.</Text>
          <Button title="Finish" onPress={completeOnboarding} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#121212' },
  title: { fontSize: 24, fontWeight: 'bold', color: 'white', marginBottom: 20, textAlign: 'center' },
  stepContainer: { padding: 20, backgroundColor: '#1e1e1e', borderRadius: 10 },
  text: { fontSize: 18, color: 'white', marginBottom: 10 },
  subtext: { fontSize: 14, color: '#aaa', marginBottom: 20 },
});
