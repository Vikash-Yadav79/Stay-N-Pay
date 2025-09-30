/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
} from 'react-native';
import CustomVectorIcons from './CustomVectorIcons';
import { useNavigation } from '@react-navigation/native';
import FontFamily from '@assets/Fonts/FontFamily';
import { useTheme } from '@theme/themeContext';
import { moderateScale } from 'react-native-size-matters';
import IMAGES from '@assets/images';

type AuthenticationHeaderProps = {
  title?: string;
  subtitle?: any;
};

const AuthenticationHeader: React.FC<AuthenticationHeaderProps> = ({
  title,
  subtitle,
}) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = getStyles(theme);

  const handleDarkMode = () => {
    toggleTheme();
  };

  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <View style={styles.headCont}>
        <Text
          style={{
            fontSize: moderateScale(20),
            fontFamily: FontFamily.PoppinsSemiBold,
            color: theme.black,
          }}
        >
          {title}
        </Text>
        <Text
          style={{
            fontSize: moderateScale(12),
            fontFamily: FontFamily.PoppinsRegular,
            color: theme.black,
            lineHeight: 15,
            marginTop: moderateScale(5),
          }}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
};

const getStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 15,
      marginTop: Platform.OS === 'android' ? moderateScale(25) : 0,
    },
    headCont: {
      marginVertical: moderateScale(25),
    },
    logoContainer: {
      width: '80%',
      marginLeft: moderateScale(10),
    },
    logo: {
      width: moderateScale(150),
      height: moderateScale(52),
      resizeMode: 'contain',
    },
    title: {
      fontSize: moderateScale(16),
      fontFamily: FontFamily.PoppinsSemiBold,
      color: theme.text,
    },
    iconsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
  });

export default AuthenticationHeader;
