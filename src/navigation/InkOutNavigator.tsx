import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ProfilePostScreen from '../screens/inkout/ProfilePostScreen';
import ProfileFeedScreen from '../screens/inkout/ProfileFeedScreen';
import InkOut from '@prinkout/screens/inkout/InkOut';

export type InkOutStackParamList = {
  InkOut: undefined;
  ProfilePostScreen: undefined;
  ProfileFeedScreen: undefined;
};
const Stack = createStackNavigator<InkOutStackParamList>();

const InkOutNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="InkOut" component={InkOut} />
      <Stack.Screen name="ProfilePostScreen" component={ProfilePostScreen} />
      <Stack.Screen name="ProfileFeedScreen" component={ProfileFeedScreen} />
    </Stack.Navigator>
  );
};

export default InkOutNavigator;