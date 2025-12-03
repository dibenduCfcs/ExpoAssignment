import * as Notifications from 'expo-notifications';
import {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import WebView from 'react-native-webview';

interface Props {
  navigation: any;
}

const WebViewScreen: React.FC<Props> = ({navigation}) => {
  const [isLoading, setIsLoading] = useState(false);
  const webPageLoadNotificationTrigger = useRef(false);
  useNotifications();

  const sendNotificationWebViewLoad = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'WebView Loaded',
        body: 'Hey, Your page is loaded successfully.',
      },
      trigger: {
        // type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 1,
      },
    });
  };
  const sendNotification1 = async () => {
    await Notifications.cancelScheduledNotificationAsync('notify1');
    await Notifications.scheduleNotificationAsync({
      identifier: 'notify1',
      content: {
        title: 'Reminder Scheduled',
        body: 'Your reminder has been successfully added and will alert you shortly.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
      },
    });
  };
  const sendNotification2 = async () => {
    await Notifications.cancelScheduledNotificationAsync('notify2');
    await Notifications.scheduleNotificationAsync({
      identifier: 'notify2',
      content: {
        title: 'Action Completed',
        body: 'Your request has been processed. Check your dashboard for details.',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 5,
      },
    });
  };

  return (
    <View style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={{uri: 'https://expo.dev'}}
        style={{flex: 1}}
        onLoadStart={() => {
          setIsLoading(true);
        }}
        onLoadEnd={() => {
          setIsLoading(false);
          if (!webPageLoadNotificationTrigger.current) {
            sendNotificationWebViewLoad();
            webPageLoadNotificationTrigger.current = true;
          }
        }}
      />

      <View style={styles.buttons} pointerEvents="box-none">
        <View style={styles.row}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.btn}
            onPress={sendNotification1}>
            <Text style={styles.btnText}>{'Notify 1'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.btn3}
            onPress={sendNotification2}>
            <Text style={styles.btnText}>{'Notify 2'}</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.btn2}
          onPress={() => navigation.navigate('VideoPlayer')}>
          <Text style={styles.btnText}>{'Go To Video Player'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  buttons: {
    padding: 10,
    paddingBottom: 30,
    gap: 10,
    position: 'absolute',
    bottom: 0,
    width: 375,
    alignItems: 'center',
  },

  btn: {
    backgroundColor: '#1976D2', // blue color
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: 330 / 2,
  },
  btn3: {
    backgroundColor: '#197638', // blue color
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: 330 / 2,
  },
  btn2: {
    backgroundColor: '#A41976', // blue color
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: 340,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export function useNotifications() {
  useEffect(() => {
    async function setup() {
      // ask notification permission
      const {status} = await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        alert('Permission not granted for notifications!');
        return;
      }

      Notifications.setNotificationHandler({
        handleNotification:
          async (): Promise<Notifications.NotificationBehavior> => ({
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowBanner: true,
            shouldShowList: true,
            priority: Notifications.AndroidNotificationPriority.HIGH,
          }),
      });
    }

    setup();
  }, []);
}

export default WebViewScreen;
