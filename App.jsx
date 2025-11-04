/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { StatusBar, StyleSheet, useColorScheme, View, Text, Image } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';

function App() {
  // const style = {
  //   topContainer: {
  //     width: '100%', 
  //     height: '100%', 
  //     backgroundColor: "green", 
  //     flex: 1, 
  //     justifyContent: 'center', 
  //     alignItems: 'center'
  //   },
  //   textAline:{
  //     color: 'white', 
  //     fontSize: 24, 
  //     fontWeight: 'bold'
  //   },
  //   image1:{
  //     width: 100, 
  //     height: 100,
  //     imageURL:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',
  //   }
  // }

  return (
    <SafeAreaView style={styles.topContainer}>
      {/* <Text style={styles.textAline}>Aline BC</Text>
      <Image source={{ uri: styles.image1.imageURL }} style={styles.image1} /> */}
      
    </SafeAreaView>
  );
}
export default App;

const styles = StyleSheet.create({
  topContainer: {
      width: '100%', 
      height: '100%', 
      backgroundColor: "#e9d7d7ff", 
      // flex: 1, 
      // justifyContent: 'center', 
      // alignItems: 'center'
    },
    textAline:{
      color: 'white', 
      fontSize: 24, 
      fontWeight: 'bold'
    },
    image1:{
      width: 100, 
      height: 100,
      imageURL:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000',
    }
})
