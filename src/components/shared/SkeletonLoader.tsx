import { View } from "react-native";

interface SkeletonLoaderProps {
    width?: number | string;
    height?: number;
    style?: object;
}

export const SkeletonLoader = ({ width = '100%', height = 12, style }: SkeletonLoaderProps) => {
    return (
        <View style={[{ width, height, borderRadius: 6, backgroundColor: '#E9EEF8' }, style]}>
            {/* For a real shimmer, integrate a small animated gradient lib; this is a harmless placeholder */}
        </View>
    );
};