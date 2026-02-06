import { Colors } from '@/constants/Colors';
import {
  Tabs,
  useSegments,
} from 'expo-router';
import React from 'react';
import { Platform, Pressable } from 'react-native';

function TabBarButton(props: any) {
  return <Pressable {...props} />;
}

export default function TabLayout() {
  const segments = useSegments();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors['light'].tint,
        headerShown: false,
        tabBarIconStyle: { display: "none" },
        tabBarStyle: [
          {
            borderTopWidth: 0,
            backgroundColor: 'rgba(244, 246, 250, 1)'
          },
          Platform.select({
            ios: {
              position: 'absolute',
            },
            default: {
            },
        })],
        tabBarButton: (props) => <TabBarButton {...props} android_ripple={null} />
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Calculator',
          tabBarLabelStyle: {
            fontSize: 12,
            width: '100%',
            lineHeight: 38,
            fontFamily: 'InterSemiBold',
            color: segments[1] === 'home' ? Colors['light'].tabActiveLabelColor : Colors['light'].tabLabelColor,
            backgroundColor: segments[1] === 'home' ? Colors['light'].tabActiveLabelBGColor : Colors['light'].tabLabelBGColor,
            borderRadius: 12,
            marginLeft: 8,
            marginRight: 4,
          }
        }}
        
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarLabelStyle: {
            fontSize: 12,
            width: '100%',
            lineHeight: 38,
            fontFamily: 'InterSemiBold',
            color: segments[1] === 'history' ? Colors['light'].tabActiveLabelColor : Colors['light'].tabLabelColor,
            backgroundColor: segments[1] === 'history' ? Colors['light'].tabActiveLabelBGColor : Colors['light'].tabLabelBGColor,
            borderRadius: 12,
            marginLeft: 8,
            marginRight: 4,
          }
        }}
      />
      <Tabs.Screen
        name="exchange-rate"
        options={{
          title: 'Exchange rate',
          tabBarLabelStyle: {
            fontSize: 12,
            width: '100%',
            lineHeight: 38,
            fontFamily: 'InterSemiBold',
            color: segments[1] === 'exchange-rate' ? Colors['light'].tabActiveLabelColor : Colors['light'].tabLabelColor,
            backgroundColor: segments[1] === 'exchange-rate' ? Colors['light'].tabActiveLabelBGColor : Colors['light'].tabLabelBGColor,
            borderRadius: 12,
            marginLeft: 8,
            marginRight: 4,
          }
        }}
      />

      <Tabs.Screen
        name="exchange-rate/[id]"
        options={{
          href: null
        }}
      />
    </Tabs>
  );
}
