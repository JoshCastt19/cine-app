import EmptyState from '@/components/EmptyState'

const FavoritesScreen = () => {
    return (
        <EmptyState
            title='Favoritos'
            icon='star-outline'
            message='Aún no tienes películas favoritas.'
        />
    )
}

export default FavoritesScreen
