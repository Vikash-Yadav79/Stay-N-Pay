import React, { ReactNode } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle, TextStyle } from 'react-native';
import FontFamily from '@assets/Fonts/FontFamily';
import { moderateScale } from 'react-native-size-matters';
import { useTheme } from '@theme/themeContext';
import createBasicStyles from 'styles';

interface DrawerItemProps {
  title?: string;
  onPress?: () => void;
  icon?: ReactNode;
  backgroundColor?: string;
}

const DrawerItem: React.FC<DrawerItemProps> = ({ title, onPress, icon, backgroundColor }) => {

  const { theme, isDark, toggleTheme } = useTheme();

    const styles = getStyles(theme);
    const basicStyles = createBasicStyles(theme);

  return (
    <View>
      <TouchableOpacity onPress={onPress} activeOpacity={0.6} style={styles.touchable}>
        <View style={[styles.iconWrapper, { backgroundColor }]}>
          {icon}
        </View>
        <View style={styles.textWrapper}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.divider} />
    </View>
  );
};

export default DrawerItem;

const getStyles = (theme: any) =>
  StyleSheet.create({
  touchable: {
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  iconWrapper: {
    width: 45,
    height: 45,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  textWrapper: {
    paddingLeft: 10,
    flex: 1,
  } as ViewStyle,
  title: {
    color: theme.black,
    fontFamily: FontFamily.PoppinsMedium,
    fontSize: moderateScale(15),
  } as TextStyle,
  divider: {
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    marginHorizontal: 10,
  } as ViewStyle,
});
