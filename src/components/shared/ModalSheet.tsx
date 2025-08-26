import { Modal, StyleSheet, View } from "react-native";

interface ModalSheetProps {
    visible: boolean;
    onRequestClose: () => void;
    children: React.ReactNode;
    contentStyle?: object;
}

export const ModalSheet = ({ visible, onRequestClose, children, contentStyle }: ModalSheetProps) => {
    return (
        <Modal animationType="slide" visible={visible} transparent onRequestClose={onRequestClose}>
            <View style={styles.modalOverlay}>
                <View style={[styles.modalContent, contentStyle]}>
                    {children}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'flex-end' },
    modalContent: { backgroundColor: '#fff', padding: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: '90%' },
});