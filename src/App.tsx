// import React, { useCallback } from 'react';
// import { Alert, Button, Linking, StyleSheet, View } from 'react-native';

// const supportedUrl = 'https://google.com';
// const unsupportedUrl = 'slack://open?team=123456';

// type OpenUrlButtonProps = {
//   url: string;
//   children: string;
// };

// // console.log(Linking.canOpenURL(supportedUrl))

// const OpenURLButton = ({ url, children }: OpenUrlButtonProps) => {
//   const handlePress = useCallback(async () => {
//     try {
//       const supported = await Linking.openURL(url);
//       console.log(supported)
//       if (supported) {
//         await Linking.openURL(url);
//       } else {
//         Alert.alert(`Don't know how to open this URL: ${url}`);
//       }
//     } catch (err) {
//       console.error('An error occurred while opening URL', err);
//       Alert.alert('Error', 'Something went wrong while opening the URL');
//     }
//   }, [url]);

//   return <Button title={children} onPress={handlePress} />;
// };

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <OpenURLButton url={supportedUrl}>Open Google</OpenURLButton>
//       <OpenURLButton url={unsupportedUrl}>Open Slack (unsupported)</OpenURLButton>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });


// import React, { useCallback } from 'react';
// import { Button, Linking, StyleSheet, View } from 'react-native';


// interface OpenSettings {
//   children: string
// }

// const OpenSettings = ({children}: OpenSettings)=>{
//     const handlePress = useCallback(
//       async ()=>{
//         // console.log(Linking.)
//       await Linking.openSettings();
//     },[])
//     return <Button title={children}  onPress={handlePress}/>
// }

// const App =()=>{
//   return (
//     <View style={styles.container}>
//       <OpenSettings>Open Settings</OpenSettings>
//     </View>
//   )
// }

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center'
//   }
// })

// import React, { useEffect, useState } from "react";
// import { Linking, StyleSheet, Text, View } from "react-native";


// const useInitialURL = ()=>{
//   const [url , setUrl] = useState<string| null>(null);
//   const [processing,setProcessing] = useState(true);
//   useEffect(()=>{
//     const getUrlAsync = async ()=>{
//       const initialUrl = await Linking.getInitialURL();
//       setTimeout(()=>{
//         setUrl(initialUrl)
//         setProcessing(false)
//       },1000)
//     };

//     getUrlAsync();
//   },[])

//   return {url,processing}
// }

// const App = () => {
//   const {url: initialUrl, processing} = useInitialURL();

//   return (
//     <View style={styles.container}>
//       <Text>
//         {processing
//           ? 'Processing the initial url from a deep link'
//           : `The deep link is: ${initialUrl || 'None'}`}
//       </Text>
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });


// App.tsx
import React from 'react';
import { Button, Linking, StyleSheet, View, Text } from 'react-native';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';
import { WebView } from 'react-native-webview';

enableScreens();
const Stack = createNativeStackNavigator();

function HomeScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Screen</Text>

      <Button
        title="Go to React Native Docs (internal)"
        onPress={() =>
          navigation.navigate('WebViewScreen', {
            url: 'https://reactnative.dev/docs/environment-setup',
          })
        }
      />

      <Button
        title="Open Deep Link (myapp://reactnativedocs)"
        onPress={() => Linking.openURL('myapp://reactnativedocs')}
      />
    </View>
  );
}

function WebViewScreen({ route }) {
  return <WebView source={{ uri: route.params.url }} style={{ flex: 1 }} />;
}

// Linking config
const linking = {
  prefixes: ['myapp://'],
  config: {
    screens: {
      Home: 'home',
      WebViewScreen: 'reactnativedocs',
    },
  },
};

export default function App() {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
          name="WebViewScreen"
          component={WebViewScreen}
          options={{ title: 'React Native Docs' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});
