import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet, Image } from 'react-native';
import { colors } from '../src/styles/colors';

const CustomButton = ({
    title, 
    onPress, 
    type = 'primary',
    icon = null,
    disabled = false,
    style = {}
}) => {
    const renderIcon = () => {
        if (icon === 'Google') {
            return (
                <View style={styles.iconContainer}>
                    <Image
                        source={require('../assets/Google.png')}
                        style={styles.googleIcon}
                        resizeMode="contain"
                    />
                </View>
            );
        } else if (icon) {
            return (
                <View style={styles.iconContainer}>
                    <Text style={styles.iconText}>{icon}</Text>
                </View>
            );
        }
        return null;
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                type  === 'primary' ? styles.primaryButton : styles.secondaryButton,
                type === 'success' ? styles.succesButton : null,
                type === 'warning' ? styles.warningButton : null,
                type === 'danger' ? styles.dangerButton : null,
                disabled && styles.disabledButton,
                style
            ]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
        >
            <View style={styles.buttonContent}>
                {renderIcon()}
                <Text style={[
                    styles.buttonText,
                    type === 'primary' ? styles.primaryButtonText : styles.secondaryButtonText,
                    type === 'success' ? styles.primaryButtonText : null,
                    type === 'warning' ? styles.primaryButtonText : null,
                    type === 'danger' ? styles.primaryButtonText : null,
                    disabled && styles.disabledButtonText
                ]}>
                    {title}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        borderRadius: 12,
        marginVertical: 8,
        elevation: 2,
        shadowColor: colors.neutrals[900],
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius:3.84,
    },
    primaryButton: {
        backgroundColor: colors.primary[500],
    },
    succesButton: {
        backgroundColor: colors.success[500],
    },
    warningButton: {
        backgroundColor: colors.warning[500],
    },
    dangerButton:{
        backgroundColor: colors.danger[500],
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: colors.neutrals[300],
        elevation: 0,
        shadowOpacity: 0,
    },
    disabledButton: {
        backgroundColor: colors.neutrals[400],
        elevation: 0,
        shadowOpacity:0,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconContainer: {
        width: 24,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        marginRight: 12,
        justifyContent: 'center',
        alignItems: 'center',

    },
    iconText: {
        fontSize: 14,
    },
    googleIcon: {
        width: 20,
        height: 20,
    },
    buttonText: {
        fontSize: 16,
        fontWeight:'600',
        textAlign:'center',
    },
    primaryButtonText: {
        color: colors.text.white,
    },
    secondaryButtonText: {
        color: colors.text.secondary,
    },
    disabledButtonText: {
        color: colors.text.disabled,
    },

});

export default CustomButton;

