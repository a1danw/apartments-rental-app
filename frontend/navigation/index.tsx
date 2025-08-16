import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
//  import * as React from "react";
import { ColorSchemeName, Pressable } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../theme"; // ui theme colors

// import { useEffect } from "react";
// import * as Notifications from "expo-notifications";

// screens
import { AccountScreen } from "../screens/account/AccountScreen";
import { SavedScreen } from "../screens/main/SavedScreen";
import { SearchScreen } from "../screens/search/SearchScreen";
import { FindLocationsScreen } from "../screens/search/FindLocationsScreen";
// import { SignInScreen } from "../screens/SignInScreen";
// import { SignUpScreen } from "../screens/SignUpScreen";
// import { ForgotPasswordScreen } from "../screens/ForgotPasswordScreen";
// import { ResetPasswordScreen } from "../screens/ResetPasswordScreen";
// import { MessagePropertyScreen } from "../screens/MessagePropertyScreen";
import {
  AccountTabParamList,
  RootStackParamList,
  RootTabParamList,
  RootTabScreenProps,
} from "../types/navigation";
// import LinkingConfiguration from "./LinkingConfiguration";

// import { PropertyDetailsScreen } from "../screens/PropertyDetailsScreen";
// import { AddPropertyScreen } from "../screens/AddPropertyScreen";
// import { EditPropertyScreen } from "../screens/EditPropertyScreen";
// import { MyPropertiesScreen } from "../screens/MyPropertiesScreen";
// import { ManageUnitsScreen } from "../screens/ManageUnitsScreen";
// import { ReviewScreen } from "../screens/ReviewScreen";
// import { useNotifications } from "../hooks/useNotifications";
// import { AccountSettingsScreen } from "../screens/AccountSettingsScreen";
// import { ConversationsScreen } from "../screens/ConversationsScreen";
// import { MessagesScreen } from "../screens/MessagesScreen";

// Bottom tab icons
function TabBarIcon(props: {
  name: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  color: string;
}) {
  return (
    <MaterialCommunityIcons size={30} style={{ marginBottom: -3 }} {...props} />
  );
}

export default function Navigation({
  colorScheme,
}: {
  colorScheme: ColorSchemeName;
}) {
  return (
    <NavigationContainer
    // linking={LinkingConfiguration} theme={DefaultTheme}
    >
      <RootNavigator />
    </NavigationContainer>
  );
}

// Main stack navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  // const { registerForPushNotificationsAsync, handleNotificationResponse } =
  //   useNotifications();

  // useEffect(() => {
  //   registerForPushNotificationsAsync();
  //   Notifications.setNotificationHandler({
  //     handleNotification: async () => ({
  //       shouldShowAlert: true,
  //       shouldPlaySound: true,
  //       shouldSetBadge: true,
  //     }),
  //   });

  //   const responseListener =
  //     Notifications.addNotificationResponseReceivedListener(
  //       handleNotificationResponse
  //     );

  //   return () => {
  //     if (responseListener)
  //       Notifications.removeNotificationSubscription(responseListener);
  //   };
  // }, []);

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Root"
        component={BottomTabNavigator}
        options={{ headerShown: false }}
      />

      <Stack.Group screenOptions={{ presentation: "modal" }}>
        {/* top input will navigate to find location screen */}
        <Stack.Screen
          name="FindLocations"
          component={FindLocationsScreen}
          options={{ headerShown: false }}
        />
        {/*<Stack.Screen*/}
        {/*  name="SignIn"*/}
        {/*  component={SignInScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="SignUp"*/}
        {/*  component={SignUpScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="ForgotPassword"*/}
        {/*  component={ForgotPasswordScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="ResetPassword"*/}
        {/*  component={ResetPasswordScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="PropertyDetails"*/}
        {/*  component={PropertyDetailsScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="MessageProperty"*/}
        {/*  component={MessagePropertyScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="AddProperty"*/}
        {/*  component={AddPropertyScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="EditProperty"*/}
        {/*  component={EditPropertyScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="MyProperties"*/}
        {/*  component={MyPropertiesScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="ManageUnits"*/}
        {/*  component={ManageUnitsScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
        {/*<Stack.Screen*/}
        {/*  name="Review"*/}
        {/*  component={ReviewScreen}*/}
        {/*  options={{ headerShown: false }}*/}
        {/*/>*/}
      </Stack.Group>
    </Stack.Navigator>
  );
}

// Bottom tab navigator
const BottomTab = createBottomTabNavigator<RootTabParamList>();

function BottomTabNavigator() {
  return (
    // default/first bottom tab
    <BottomTab.Navigator
      initialRouteName="Search"
      // bottom icon set to primary green color
      screenOptions={{
        tabBarActiveTintColor: theme["color-primary-500"],
      }}
    >
      <BottomTab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="magnify" color={color} />
          ),
        }}
      />
      <BottomTab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="heart-outline" color={color} />
          ),
        }}
      />
      <BottomTab.Screen
        name="AccountRoot"
        component={AccountScreen}
        options={{
          headerShown: false,
          tabBarLabel: "Account",
          tabBarIcon: ({ color }) => (
            <TabBarIcon name="account-circle-outline" color={color} />
          ),
        }}
      />
    </BottomTab.Navigator>
  );
}

// const AccountStackNavigator = createNativeStackNavigator<AccountTabParamList>();
// const AccountStack = () => (
//   <AccountStackNavigator.Navigator initialRouteName="Account">
//     <AccountStackNavigator.Screen
//       name="Account"
//       component={AccountScreen}
//       options={{ headerShown: false }}
//     />
//     <AccountStackNavigator.Screen
//       name="Settings"
//       component={AccountSettingsScreen}
//       options={{
//         headerTitle: "Account Settings",
//         headerBackTitle: "Back",
//       }}
//     />
//     <AccountStackNavigator.Screen
//       name="Conversations"
//       component={ConversationsScreen}
//       options={{ headerTitle: "Conversations", headerBackTitle: "Back" }}
//     />
//     <AccountStackNavigator.Screen
//       name="Messages"
//       component={MessagesScreen}
//       options={{
//         headerBackTitle: "Back",
//       }}
//     />
//   </AccountStackNavigator.Navigator>
// );
