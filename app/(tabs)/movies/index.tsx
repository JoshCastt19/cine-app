import { Movie } from '@/infrastructure/interfaces/movie.interface';
import { nowPlayingAction } from '@/services/actions/now_playing.action';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MAX_WIDTH = 1100;

const getColumns = (width: number) => {
    if (width >= 1000) return 5;
    if (width >= 760) return 4;
    if (width >= 520) return 3;
    return 2;
}

const MoviesScreen = () => {

    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { width } = useWindowDimensions();
    const { top } = useSafeAreaInsets();

    const contentWidth = Math.min(width, MAX_WIDTH);
    const columns = getColumns(contentWidth);

    useEffect(() => {
        let active = true;

        const loadMovies = async () => {
            try {
                const result = await nowPlayingAction();
                if (active) setMovies(result);
            } catch (error) {
                if (active) setError("No se pudo cargar las películas.");
            } finally {
                if (active) setLoading(false);
            }
        }

        loadMovies();

        return () => {
            active = false;
        }
    }, [])

    if (loading) {
        return (
            <View className='flex-1 items-center justify-center bg-neutral-950'>
                <ActivityIndicator size='large' color='#f59e0b' />
                <Text className='mt-3 text-neutral-300'>Cargando películas...</Text>
            </View>
        )
    }

    if (error) {
        return (
            <View className='flex-1 items-center justify-center bg-neutral-950 px-6'>
                <Text className='text-center text-base text-neutral-300'>{error}</Text>
            </View>
        )
    }

    return (
        <View className='flex-1 items-center bg-neutral-950'>
            <FlatList
                key={columns}
                numColumns={columns}
                data={movies}
                style={{ width: contentWidth }}
                contentContainerStyle={{ paddingHorizontal: 8, paddingTop: top + 12, paddingBottom: 24 }}
                keyExtractor={(m) => String(m.id)}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View className='px-2 pb-4'>
                        <Text className='text-3xl font-bold text-white'>Cartelera</Text>
                        <Text className='mt-1 text-sm text-neutral-400'>En cines ahora</Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const year = item.releaseDate.getFullYear();

                    return (
                        <Pressable
                            style={{ width: `${100 / columns}%` }}
                            className='p-2 active:opacity-70'
                            onPress={() => router.push({ pathname: '/movies/[id]', params: { id: String(item.id) } })}
                        >
                            <View className='overflow-hidden rounded-xl bg-neutral-800'>
                                {item.poster ? (
                                    <Image source={{ uri: item.poster }} className='w-full aspect-[2/3]' resizeMode='cover' />
                                ) : (
                                    <View className='w-full aspect-[2/3] items-center justify-center'>
                                        <Text className='text-neutral-500'>Sin imagen</Text>
                                    </View>
                                )}
                                {item.rating > 0 && (
                                    <View className='absolute right-2 top-2 rounded-md bg-black/70 px-1.5 py-0.5'>
                                        <Text className='text-xs font-bold text-amber-400'>★ {item.rating.toFixed(1)}</Text>
                                    </View>
                                )}
                            </View>
                            <Text className='mt-2 font-bold text-white' numberOfLines={2}>{item.title}</Text>
                            <Text className='text-xs text-neutral-400'>{isNaN(year) ? '—' : year}</Text>
                        </Pressable>
                    )
                }}
            />
        </View>
    )
}

export default MoviesScreen
