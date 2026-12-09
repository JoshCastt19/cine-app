import { MovieDetail } from '@/infrastructure/interfaces/movie.interface';
import { movieByIdAction } from '@/services/actions/movie_by_id.action';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, useWindowDimensions, View } from 'react-native';

const MAX_WIDTH = 800;

const formatDuration = (minutes: number) => {
    if (!minutes) return null;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h} h ${m} min` : `${m} min`;
}

const MovieScreen = () => {

    const { id } = useLocalSearchParams<{ id: string }>();
    const { width } = useWindowDimensions();

    const [movie, setMovie] = useState<MovieDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const contentWidth = Math.min(width, MAX_WIDTH);
    const posterWidth = Math.min(contentWidth * 0.32, 160);

    useEffect(() => {
        let active = true;

        const loadMovie = async () => {
            try {
                const result = await movieByIdAction(id);
                if (active) setMovie(result);
            } catch (error) {
                if (active) setError("No se pudo cargar la película.");
            } finally {
                if (active) setLoading(false);
            }
        }

        loadMovie();

        return () => {
            active = false;
        }
    }, [id])

    if (loading || error || !movie) {
        return (
            <View className='flex-1 items-center justify-center bg-neutral-950 px-6'>
                <Stack.Screen options={{ title: '' }} />
                {loading
                    ? <ActivityIndicator size='large' color='#f59e0b' />
                    : <Text className='text-center text-base text-neutral-300'>{error}</Text>}
            </View>
        )
    }

    const year = movie.releaseDate.getFullYear();
    const duration = formatDuration(movie.duration);

    return (
        <ScrollView className='flex-1 bg-neutral-950' contentContainerStyle={{ alignItems: 'center', paddingBottom: 32 }}>
            <Stack.Screen options={{ title: movie.title }} />

            <View style={{ width: contentWidth }}>
                {movie.backdrop ? (
                    <Image source={{ uri: movie.backdrop }} className='w-full aspect-video' resizeMode='cover' />
                ) : (
                    <View className='w-full aspect-video bg-neutral-800' />
                )}

                <View className='flex-row px-4' style={{ marginTop: -posterWidth * 0.5 }}>
                    {movie.poster ? (
                        <Image
                            source={{ uri: movie.poster }}
                            style={{ width: posterWidth }}
                            className='aspect-[2/3] rounded-xl border-2 border-neutral-900'
                        />
                    ) : null}

                    <View className='flex-1 justify-end pl-4'>
                        <Text className='text-xl font-bold text-white' numberOfLines={3}>{movie.title}</Text>
                        <Text className='mt-1 text-sm text-neutral-400'>
                            {[isNaN(year) ? null : year, duration].filter(Boolean).join(' · ')}
                        </Text>
                        <Text className='mt-1 font-bold text-amber-400'>★ {movie.rating.toFixed(1)} / 10</Text>
                    </View>
                </View>

                {movie.genres.length > 0 && (
                    <View className='mt-5 flex-row flex-wrap px-4'>
                        {movie.genres.map((genre) => (
                            <View key={genre} className='mb-2 mr-2 rounded-full bg-neutral-800 px-3 py-1'>
                                <Text className='text-xs text-neutral-200'>{genre}</Text>
                            </View>
                        ))}
                    </View>
                )}

                <View className='mt-4 px-4'>
                    <Text className='mb-2 text-lg font-bold text-white'>Sinopsis</Text>
                    <Text className='text-base leading-6 text-neutral-300'>
                        {movie.description || 'Sin descripción disponible.'}
                    </Text>
                </View>
            </View>
        </ScrollView>
    )
}

export default MovieScreen
