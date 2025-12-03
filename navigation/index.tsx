import VideoPlayerScreen from '@/screens/VideoPlayerScreen';
import WebViewScreen from '@/screens/WebViewScreen';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StatusBar} from 'react-native';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <>
      <StatusBar backgroundColor={'#00000'} />
      <Stack.Navigator>
        <Stack.Screen
          name="WebViewPage"
          component={WebViewScreen}
          options={{title: 'WebView + Notifications'}}
        />

        <Stack.Screen
          name="VideoPlayer"
          component={VideoPlayerScreen}
          options={{title: 'HLS Video Player'}}
        />
      </Stack.Navigator>
    </>
  );
}
