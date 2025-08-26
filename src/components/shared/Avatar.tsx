import { Image, Text, View } from "react-native";

interface AvatarProps {
    uri?: string;
    size?: number;
    initials?: string;
    style?: object;
}

export const Avatar = ({ uri, size = 40, initials, style }: AvatarProps) => {
    return (
        <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#E6E9EE' }, style]}>
            {uri ? (
                <Image source={{ uri }} style={{ width: size, height: size }} resizeMode="cover" />
            ) : (
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Text>{initials}</Text>
                </View>
            )}
        </View>
    );
};