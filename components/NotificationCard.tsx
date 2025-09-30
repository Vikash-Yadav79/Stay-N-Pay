import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import { useTheme } from '@theme/themeContext';
import FontFamily from '@assets/Fonts/FontFamily';
import CustomVectorIcons from './CustomVectorIcons';
import moment from 'moment';

const NotificationCard = (props: any) => {
    const { title, message, date, isRead, userName, notificationType } = props;
    const { theme, isDark } = useTheme();

    // Format the date properly (assuming it's a timestamp in milliseconds)
    const formattedDate = moment(date).isValid()
        ? moment(date).format('DD MMM YYYY, hh:mm A')
        : 'Invalid date';

    // Generate appropriate message based on notification type/title
    const getNotificationMessage = () => {
        if (message) return message;

        // Create descriptive messages based on notification title
        switch (title) {
            case 'Payment Approved':
                return 'Your payment has been successfully approved by the system.';
            case 'Payment Submitted':
                return 'Your payment has been submitted and is awaiting approval.';
            default:
                return 'You have a new notification.';
        }
    };

    // Get appropriate icon based on notification type
    const getNotificationIcon = () => {
        switch (title) {
            case 'Payment Approved':
            case 'Payment Submitted':
                return 'credit-card';
            default:
                return 'bell';
        }
    };

    return (
        <View style={{
            marginTop: moderateScale(10),
            backgroundColor: isDark ? theme.pageBackgroundColor : theme.white,
            borderRadius: 10,
            padding: moderateScale(15),
            borderWidth: 1,
            borderColor: '#D2D2D2',
            opacity: isRead ? 0.7 : 1,
            shadowColor: isDark ? '#000' : '#ddd',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', width: '100%' }}>
                <View style={{
                    borderRadius: 100,
                    width: moderateScale(40),
                    height: moderateScale(40),
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isRead ? theme.gray : theme.themeColorLight,
                    marginRight: moderateScale(12),
                }}>
                    <CustomVectorIcons
                        name={getNotificationIcon()}
                        iconSet='Feather'
                        color={isRead ? theme.grayDark : theme.themeColor}
                        size={moderateScale(18)}
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontSize: moderateScale(14),
                        fontFamily: FontFamily.PoppinsSemiBold,
                        color: theme.black,
                        marginBottom: moderateScale(4),
                    }}>
                        {title}
                    </Text>

                    <Text style={{
                        fontSize: moderateScale(12),
                        fontFamily: FontFamily.PoppinsRegular,
                        color: theme.subtitleColor,
                        lineHeight: moderateScale(18),
                        marginBottom: moderateScale(6),
                    }}>
                        {getNotificationMessage()}
                    </Text>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{
                            fontSize: moderateScale(10),
                            fontFamily: FontFamily.PoppinsMedium,
                            color: theme.subtitleColor,
                        }}>
                            {formattedDate}
                        </Text>

                        {userName && (
                            <Text style={{
                                fontSize: moderateScale(10),
                                fontFamily: FontFamily.PoppinsMedium,
                                color: theme.themeColor,
                            }}>
                                {userName}
                            </Text>
                        )}
                    </View>
                </View>
            </View>

            {!isRead && (
                <View style={{
                    position: 'absolute',
                    top: moderateScale(12),
                    right: moderateScale(12),
                    width: moderateScale(8),
                    height: moderateScale(8),
                    borderRadius: moderateScale(4),
                    backgroundColor: theme.themeColor,
                }} />
            )}
        </View>
    );
};

export default NotificationCard;