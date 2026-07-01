type FavoriteType = 'team' | 'match'

interface FavoritesState {
  teams: string[]
  matches: string[]
  hideCompleted: boolean
}

const defaultState: FavoritesState = { teams: [], matches: [], hideCompleted: false }

export function useFavorites() {
  const state = useState<FavoritesState>('wc_favorites', () => ({ ...defaultState }))

  function loadFavorites() {
    if (typeof localStorage === 'undefined') return
    const raw = localStorage.getItem('wc_favorites')
    if (!raw) return
    try { state.value = { ...defaultState, ...JSON.parse(raw) } } catch { state.value = { ...defaultState } }
  }

  function saveFavorites() {
    if (typeof localStorage !== 'undefined') localStorage.setItem('wc_favorites', JSON.stringify(state.value))
  }

  function listFor(type: FavoriteType) {
    return type === 'team' ? state.value.teams : state.value.matches
  }

  function isFavorite(type: FavoriteType, id: string) {
    return listFor(type).includes(id)
  }

  function toggleFavorite(type: FavoriteType, id: string) {
    const key = type === 'team' ? 'teams' : 'matches'
    const set = new Set(state.value[key])
    if (set.has(id)) set.delete(id)
    else set.add(id)
    state.value = { ...state.value, [key]: [...set] }
    saveFavorites()
  }

  function setHideCompleted(value: boolean) {
    state.value = { ...state.value, hideCompleted: value }
    saveFavorites()
  }

  onMounted(loadFavorites)

  return { favorites: state, loadFavorites, isFavorite, toggleFavorite, setHideCompleted }
}
