// import React, { useRef, useState } from 'react';
// import { View, Text, TouchableOpacity, Animated, ImageBackground, StyleSheet } from 'react-native';
// import { moderateScale, scale } from 'react-native-size-matters';
// // import { FontFamily, theme } from './yourConstants'; // replace with actual path
// import createBasicStyles from 'styles';
// import { useTheme } from '@theme/themeContext';
// import FontFamily from '@assets/Fonts/FontFamily';
// import CustomLucideIcon from './CustomLucideIcon'; // replace with actual path
// import FastImage from '@d11/react-native-fast-image';
// import IMAGES from '@assets/images';

// interface OwnerPlansCardProps {
//     title: string;
//     subtitle: string;
//     price: string;
//     content: any;
//     backgroundColor?: string;
//     image?: any
// }

// const OwnerPlansCard: React.FC<OwnerPlansCardProps> = ({ image, title, subtitle, price, content, backgroundColor }) => {

//     const { theme, isDark } = useTheme();
//     const basicStyles = createBasicStyles(theme);


//     return (
//         <View style={{ marginTop: moderateScale(5), backgroundColor: isDark ? theme.pageBackgroundColor : theme.white, borderWidth: 1, borderColor: isDark ? '#FFFFFF1A' : '#0000001A', borderRadius: 12 }}>
//             <ImageBackground source={IMAGES.planBackground} style={{ flex: 1, justifyContent: 'center', padding: moderateScale(12) }} borderRadius={10} resizeMode="cover"  >
//                 <View
//                     style={{
//                         ...StyleSheet.absoluteFillObject,
//                         backgroundColor: isDark ? theme.background : backgroundColor,
//                     }}
//                 />

//                 <View>

//                     <View style={{}}>
//                         <FastImage source={image} style={{ width: moderateScale(50), height: moderateScale(50) }} tintColor={theme.black} resizeMode='contain' />
//                     </View>

//                     <View style={{ marginTop: moderateScale(15) }}>
//                         <Text style={{ fontSize: moderateScale(16), fontFamily: FontFamily.PoppinsMedium, color: theme.black, marginBottom: moderateScale(5) }}>{title}</Text>
//                         <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor, marginBottom: moderateScale(5) }}>{subtitle}</Text>
//                         <Text style={{ fontSize: moderateScale(22), fontFamily: FontFamily.PoppinsMedium, color: theme.black, marginBottom: moderateScale(5) }}>₹ {price}</Text>
//                         {content && content.length > 0 ?
//                             content && content.map((item: any, index: any) => (
//                                 <Text key={index} style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsRegular, color: theme.subtitleColor, marginBottom: moderateScale(7) }}>{item}</Text>
//                             ))
//                             :
//                             null
//                         }
//                         <View style={{ paddingHorizontal: moderateScale(25), paddingVertical: moderateScale(10), backgroundColor: theme.themeColor, borderRadius: 5, alignSelf: 'flex-start', marginTop: moderateScale(8) }}>
//                             <Text style={{ fontSize: moderateScale(14), fontFamily: FontFamily.PoppinsSemiBold, color: theme.white, marginBottom: -3 }}>Coming Soon</Text>
//                         </View>

//                     </View>

//                 </View>
//             </ImageBackground>

//         </View>
//     );
// };

// export default OwnerPlansCard;

import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Easing,
    Dimensions,
    TouchableOpacity,
    StatusBar
} from 'react-native';

const { width, height } = Dimensions.get('window');

const OwnerPlansCard = () => {
    // Animation values
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const slideUpAnim = useRef(new Animated.Value(50)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    // Background elements animation
    const bgCircle1 = useRef(new Animated.Value(0)).current;
    const bgCircle2 = useRef(new Animated.Value(0)).current;
    const bgCircle3 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        // Main content animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 800,
                easing: Easing.elastic(1),
                useNativeDriver: true,
            }),
            Animated.timing(slideUpAnim, {
                toValue: 0,
                duration: 1000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            })
        ]).start();

        // Rotating animation for decorative elements
        Animated.loop(
            Animated.timing(rotateAnim, {
                toValue: 1,
                duration: 15000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        // Pulsing animation for CTA button
        Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.05,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();

        // Background circles animation
        Animated.parallel([
            Animated.sequence([
                Animated.delay(200),
                Animated.timing(bgCircle1, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                }),
            ]),
            Animated.sequence([
                Animated.delay(400),
                Animated.timing(bgCircle2, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                }),
            ]),
            Animated.sequence([
                Animated.delay(600),
                Animated.timing(bgCircle3, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true,
                }),
            ]),
        ]).start();
    }, []);

    // Rotate interpolation
    const rotateInterpolate = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    // Background circles interpolation
    const circle1Scale = bgCircle1.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
    });

    const circle2Scale = bgCircle2.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1.2],
    });

    const circle3Scale = bgCircle3.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1.4],
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Animated Background Elements */}
            <Animated.View
                style={[
                    styles.backgroundCircle,
                    styles.circle1,
                    {
                        transform: [{ scale: circle1Scale }],
                        opacity: bgCircle1
                    }
                ]}
            />
            <Animated.View
                style={[
                    styles.backgroundCircle,
                    styles.circle2,
                    {
                        transform: [{ scale: circle2Scale }],
                        opacity: bgCircle2
                    }
                ]}
            />
            <Animated.View
                style={[
                    styles.backgroundCircle,
                    styles.circle3,
                    {
                        transform: [{ scale: circle3Scale }],
                        opacity: bgCircle3
                    }
                ]}
            />

            {/* Rotating decorative elements */}
            <Animated.View
                style={[
                    styles.rotatingElement,
                    {
                        transform: [{ rotate: rotateInterpolate }],
                    },
                ]}
            >
                <View style={styles.rotatingDot} />
                <View style={[styles.rotatingDot, styles.rotatingDot2]} />
                <View style={[styles.rotatingDot, styles.rotatingDot3]} />
            </Animated.View>

            <View style={styles.content}>
                <Animated.View
                    style={{
                        opacity: fadeAnim,
                        transform: [
                            { scale: scaleAnim },
                            { translateY: slideUpAnim }
                        ],
                    }}
                >
                    <Text style={styles.title}>Coming Soon</Text>
                    <Text style={styles.subtitle}>
                        We're working hard to bring you something amazing. Stay tuned!
                    </Text>
                </Animated.View>

                {/* Animated progress indicator */}
                <Animated.View style={[styles.progressContainer, { opacity: fadeAnim }]}>
                    <View style={styles.progressBackground}>
                        <Animated.View
                            style={[
                                styles.progressBar,
                                {
                                    transform: [{
                                        translateX: pulseAnim.interpolate({
                                            inputRange: [1, 1.05],
                                            outputRange: [0, 10]
                                        })
                                    }]
                                }
                            ]}
                        />
                    </View>
                    <Text style={styles.progressText}>Development in progress • 75%</Text>
                </Animated.View>

                {/* Countdown timer placeholder */}
                <Animated.View
                    style={[
                        styles.countdownContainer,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideUpAnim }]
                        }
                    ]}
                >
                    {/* <View style={styles.countdownItem}>
                        <Text style={styles.countdownNumber}>15</Text>
                        <Text style={styles.countdownLabel}>Days</Text>
                    </View>
                    <View style={styles.countdownItem}>
                        <Text style={styles.countdownNumber}>08</Text>
                        <Text style={styles.countdownLabel}>Hours</Text>
                    </View>
                    <View style={styles.countdownItem}>
                        <Text style={styles.countdownNumber}>42</Text>
                        <Text style={styles.countdownLabel}>Minutes</Text>
                    </View>
                    <View style={styles.countdownItem}>
                        <Text style={styles.countdownNumber}>19</Text>
                        <Text style={styles.countdownLabel}>Seconds</Text>
                    </View> */}
                </Animated.View>

                {/* CTA Button with pulse animation */}
                <Animated.View
                    style={{
                        opacity: fadeAnim,
                        transform: [{ scale: pulseAnim }],
                    }}
                >
                    <TouchableOpacity style={styles.notifyButton}>
                        <Text style={styles.notifyButtonText}>Notify Me</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>

            {/* Floating particles */}
            {[1, 2, 3, 4, 5].map((item) => (
                <Animated.View
                    key={item}
                    style={[
                        styles.floatingParticle,
                        {
                            left: `${item * 15}%`,
                            animationDelay: `${item * 0.3}s`,
                            opacity: fadeAnim,
                            transform: [
                                {
                                    translateY: pulseAnim.interpolate({
                                        inputRange: [1, 1.05],
                                        outputRange: [0, -5]
                                    })
                                }
                            ]
                        },
                    ]}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a1a',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: 30,
        zIndex: 10,
    },
    title: {
        fontSize: 48,
        fontWeight: '800',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 16,
        textShadowColor: 'rgba(100, 150, 255, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
    },
    subtitle: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'center',
        marginBottom: 40,
        lineHeight: 24,
    },
    progressContainer: {
        width: '100%',
        marginBottom: 40,
        alignItems: 'center',
    },
    progressBackground: {
        width: '100%',
        height: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 12,
    },
    progressBar: {
        width: '75%',
        height: '100%',
        backgroundColor: '#4a7cff',
        borderRadius: 3,
    },
    progressText: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 14,
    },
    countdownContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 40,
    },
    countdownItem: {
        alignItems: 'center',
    },
    countdownNumber: {
        fontSize: 28,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 4,
    },
    countdownLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.6)',
        textTransform: 'uppercase',
    },
    notifyButton: {
        backgroundColor: '#4a7cff',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 30,
        shadowColor: '#4a7cff',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    notifyButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    backgroundCircle: {
        position: 'absolute',
        borderRadius: 500,
        opacity: 0.1,
    },
    circle1: {
        width: 300,
        height: 300,
        backgroundColor: '#4a7cff',
        top: -150,
        right: -100,
    },
    circle2: {
        width: 500,
        height: 500,
        backgroundColor: '#ff4a8d',
        bottom: -250,
        left: -200,
    },
    circle3: {
        width: 400,
        height: 400,
        backgroundColor: '#4affd9',
        top: '40%',
        right: -200,
    },
    rotatingElement: {
        position: 'absolute',
        width: 200,
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    rotatingDot: {
        position: 'absolute',
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'rgba(74, 124, 255, 0.6)',
    },
    rotatingDot2: {
        transform: [{ translateX: 80 }],
        backgroundColor: 'rgba(255, 74, 141, 0.6)',
    },
    rotatingDot3: {
        transform: [{ translateY: 80 }],
        backgroundColor: 'rgba(74, 255, 217, 0.6)',
    },
    floatingParticle: {
        position: 'absolute',
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
});

export default OwnerPlansCard;