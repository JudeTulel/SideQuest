import { CustomButtonProps } from "@/type";
import cn from "clsx";
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CustomButton = ({
                          onPress,
                          title="Click Me",
                          style,
                          textStyle,
                          leftIcon,
                          isLoading = false
                      }: CustomButtonProps) => {
    return (
        <TouchableOpacity 
        style={[styles.button ]}
        onPress={onPress}>
            {leftIcon}

            <View className="flex-center flex-row">
                {isLoading ? (
                    <ActivityIndicator size="small" color="white" />
                ): (
                    <Text className={cn('text-white-100 paragraph-semibold', textStyle)}>
                        {title}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    )
}
export default CustomButton

const styles = StyleSheet.create({
    button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        borderRadius: 12,
        gap: 10,
        backgroundColor: "#D8E63C", // Default button color
      },
});