export function useStandings() {
  const store = useWorldCupStore()
  function getGroupStandings(groupId: string) {
    return store.allStandings.filter(s => s.group === groupId).sort((a, b) => a.position - b.position)
  }
  const thirdPlaceRanking = computed(() => store.allStandings.filter(s => s.position === 3).sort((a, b) => b.points - a.points || b.goalsDifference - a.goalsDifference || b.goalsFor - a.goalsFor))
  return { getGroupStandings, thirdPlaceRanking }
}
