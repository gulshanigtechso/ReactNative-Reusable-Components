import { ActivityIndicator, StyleSheet, View } from "react-native";

interface LoadingOverlayProps {
    visible: boolean;
}

export const LoadingOverlay = ({ visible }: LoadingOverlayProps) => {
    if (!visible) return null;
    return (
        <View style={styles.overlay} pointerEvents="auto">
            <ActivityIndicator size="large" />
        </View>
    );
};

const styles = StyleSheet.create({

    overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' },
});