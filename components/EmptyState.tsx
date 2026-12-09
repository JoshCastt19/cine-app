import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
    title: string;
    message: string;
    icon: 'search-outline' | 'star-outline';
}

const EmptyState = ({ title, message, icon }: Props) => {

    const { top } = useSafeAreaInsets();

    return (
        <View className='flex-1 bg-neutral-950 px-4' style={{ paddingTop: top + 12 }}>
            <Text className='px-2 text-3xl font-bold text-white'>{title}</Text>
            <View className='flex-1 items-center justify-center px-6'>
                <Ionicons name={icon} size={56} color='#525252' />
                <Text className='mt-4 text-center text-base text-neutral-400'>{message}</Text>
            </View>
        </View>
    )
}

export default EmptyState
