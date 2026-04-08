// App.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadPresets } from "../store/presetSlice";
import HomeScreen from '../screens/HomeScreen';
import SecondScreen from '../screens/SecondScreen';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

const Stack = createNativeStackNavigator();


const AppNavigator = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const restore = async () => {
      try {
        const stored = await AsyncStorage.getItem("presets");
        if (stored) {
          dispatch(loadPresets(JSON.parse(stored)));
        }
      } catch (error) {
        console.error("❌ Failed to restore presets:", error);
      }
    };

    restore();
  }, []);

  return (
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen}     options={{ headerShown: false }}/>
        <Stack.Screen name="TimerScreen" component={SecondScreen}  options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
