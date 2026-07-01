export function useMatches() {
  const store = useWorldCupStore()
  const { favorites } = useFavorites()
  const matches = computed(() => {
    const favoriteTeams = new Set(favorites.value.teams)
    const favoriteMatches = new Set(favorites.value.matches)
    return [...store.allMatches]
      .filter(match => !favorites.value.hideCompleted || match.status !== 'finished')
      .sort((a, b) => {
        const aFav = favoriteMatches.has(a.id) || favoriteTeams.has(a.homeTeamCode) || favoriteTeams.has(a.awayTeamCode)
        const bFav = favoriteMatches.has(b.id) || favoriteTeams.has(b.homeTeamCode) || favoriteTeams.has(b.awayTeamCode)
        if (aFav !== bFav) return aFav ? -1 : 1
        return new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime()
      })
  })
  return { matches }
}
