import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { Colors } from '../constants/theme';

export default function Layout() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
