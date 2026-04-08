import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/appScreen/HomeScreen";
import ProfileScreen from "../screens/appScreen/ProfileScreen";
import SettingsScreen from "../screens/appScreen/SettingsScreen";

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator>

      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      <Tab.Screen name="ProfileScreen" component={ProfileScreen} />
      <Tab.Screen name="SettingsScreen" component={SettingsScreen} />

    </Tab.Navigator>
  );
};

export default TabNavigation;