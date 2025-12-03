import {StatusBar} from 'expo-status-bar';
import {LogBox} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AppNavigator from './navigation';

LogBox.ignoreAllLogs(true);
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="red" style="light" hidden={false} />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
