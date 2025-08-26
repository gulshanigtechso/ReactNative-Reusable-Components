import { FlexStyle, View } from "react-native";

interface ColumnProps {
    children: React.ReactNode;
    style?: object;
    gap?: number;
    align?: FlexStyle['alignItems'];
    justify?: FlexStyle['justifyContent'];
}

export const Column = ({
    children,
    style,
    gap = 8,
    align = 'flex-start',
    justify = 'flex-start'
}: ColumnProps) => (
    <View style={[{ flexDirection: 'column', alignItems: align, justifyContent: justify, gap }, style]}>
        {children}
    </View>
);