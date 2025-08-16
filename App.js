import React from 'react';
import { StatusBar } from 'react-native';
import WelcomeScreen from './screens/WelcomeScreen';

const App = () => {
  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="#FAFAFA" 
        translucent={false}
      />
      <WelcomeScreen />
    </>
  );
};

export default App;