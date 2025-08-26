import { FlexStyle, View } from "react-native";

interface RowProps {
    children: React.ReactNode;
    style?: object;
    gap?: number;
    align?: FlexStyle['alignItems'];
    justify?: FlexStyle['justifyContent'];
}

export const Row = ({
    children,
    style,
    gap = 8,
    align = 'center',
    justify = 'flex-start'
}: RowProps) => (
    <View style={[{ flexDirection: 'row', alignItems: align, justifyContent: justify, gap }, style]}>
        {children}
    </View>
);