import { Stack } from 'expo-router'

const MoviesLayout = () => {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#0a0a0a' },
                headerTintColor: '#ffffff',
                headerTitleStyle: { fontWeight: 'bold' },
                contentStyle: { backgroundColor: '#0a0a0a' },
            }}
        >
            <Stack.Screen name='index' options={{ headerShown: false, }} />
            <Stack.Screen name='[id]' options={{ headerShown: true, headerBackTitle: 'Cartelera' }} />
        </Stack>
    )
}

export default MoviesLayout
