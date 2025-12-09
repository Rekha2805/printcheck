import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import ChatsListScreen from '../screens/inkin/ChatsListScreen';
import ChatScreen from '../screens/inkin/ChatScreen';

export type ChatsStackParamList = {
  ChatsListScreen: undefined;
  ChatScreen: { chat: any };
};

const Stack = createStackNavigator<ChatsStackParamList>();

const InkInNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="ChatsListScreen" component={ChatsListScreen} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
    </Stack.Navigator>
  );
};

export default InkInNavigator;