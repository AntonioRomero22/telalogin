import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    Image,
} from 'react-native';
import { colors} from '../src/styles/colors';
import CustomButton from '../components/CustomButton';

const WelcomeScreen = () => {
    const handlePrimaryAccess = () => {
        console.log('Acesso principal clicado');
    };

    const handleOtherOptions = () => {
        console.log('Outras opções clicado');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.illustrationContainer}>
                    <Image
                        source={require('../assets/casual_dog.png')}
                        style={styles.dogImage}
                        resizeMode="contain"
                    />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.title}>Ótimo dia!</Text>
                    <Text style={styles.subtitle}>Como deseja acessar? </Text>
                </View>

                <View style={styles.buttonsContainer}>
                    <CustomButton
                        title="Como deseja acessar?"
                        onPress={handlePrimaryAccess}
                        type="success"
                        icon="Google"
                    />

                    <CustomButton
                        title="Outras opções"
                        onPress={handleOtherOptions}
                        type="secondary"
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background.default,
    },
    content: {
      flex: 1,
      paddingHorizontal: 24,
      justifyContent: 'space-between',
      paddingVertical: 40,
    },
    illustrationContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    },
    dogImage: {
      width: 250,
      height: 250,
    },
    textContainer: {
      alignItems: 'center',
      marginBottom: 40,
    },
    title: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.text.primary,
      marginBottom: 8,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: 18,
      color: colors.text.secondary,
      textAlign: 'center',
    },
    buttonsContainer: {
      paddingBottom: 20,
    },
  });
  
export default WelcomeScreen;

