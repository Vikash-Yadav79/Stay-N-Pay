import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
// import { FontFamily, theme } from './yourConstants'; // replace with actual path
import createBasicStyles from 'styles';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
import CustomVectorIcons from './CustomVectorIcons';

const SettingsExpendableCard = ({ height, content, title }) => {
    const { theme, isDark } = useTheme();
    const basicStyles = createBasicStyles(theme);
    const [expanded, setExpanded] = useState(false);
    const animation = useRef(new Animated.Value(0)).current;

    const toggleExpand = () => {
        Animated.timing(animation, {
            toValue: expanded ? 0 : 1,
            duration: 400,
            useNativeDriver: false,
        }).start();
        setExpanded(!expanded);
    };

    const animatedHeight = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, height], // adjust based on your content height
    });

    const animatedOpacity = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
    });

    return (
        <View>
            <TouchableOpacity activeOpacity={0.9} onPress={toggleExpand} style={{ marginTop: moderateScale(10), width: '100%', alignSelf: 'center', height: 45, backgroundColor: isDark ? theme.pageBackgroundColor : theme.white, borderTopLeftRadius: 8, borderTopRightRadius: 8, borderBottomLeftRadius: expanded ? 0 : 8, borderBottomRightRadius: expanded ? 0 : 8, justifyContent: 'space-between', borderWidth: 1, borderColor: theme.borderColor2, paddingHorizontal: moderateScale(15), flexDirection: 'row', alignItems: 'center', borderBottomWidth: expanded ? 0 : 1 }}>
                <Text style={{ fontSize: moderateScale(15), color: theme.black, fontFamily: FontFamily.PoppinsSemiBold, marginBottom: -3 }}>{title}</Text>
                {
                    expanded ? 
                    <CustomVectorIcons name='chevron-up' iconSet='Entypo' size={20} color={theme.black} />
                    :
                    <CustomVectorIcons name='chevron-down' iconSet='Entypo' size={20} color={theme.black} />
                }
            </TouchableOpacity>

            <Animated.View style={{
                overflow: 'hidden',
                height: animatedHeight,
                opacity: animatedOpacity,
                backgroundColor: isDark ? theme.pageBackgroundColor : theme.white,
                borderTopWidth: 0,
                borderWidth: 1,
                borderColor: theme.borderColor2,
                borderBottomLeftRadius: 5,
                borderBottomRightRadius: 5,
                marginBottom: moderateScale(5)
            }}>
                {content}

            </Animated.View>
        </View>
    );
};

export default SettingsExpendableCard;
