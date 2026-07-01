export function useEgypt() {
  const store = useWorldCupStore()
  const egyptTeam = computed(() => store.getTeamByCode('EGY') || null)
  const egyptMatches = computed(() => store.egyptMatches)
  const nextEgyptMatch = computed(() => store.nextEgyptMatch)
  const egyptGroup = computed(() => egyptTeam.value?.group || egyptMatches.value.find(m => m.group)?.group || '')
  const egyptStandings = computed(() => store.allStandings.filter(s => s.group === egyptGroup.value).sort((a, b) => a.position - b.position))
  const qualificationStatus = computed(() => {
    const standing = egyptStandings.value.find(s => s.teamCode === 'EGY')
    if (!standing || standing.played === 0) return 'NOT_AVAILABLE' as const
    if (standing.qualified) return 'QUALIFIED' as const
    if (egyptMatches.value.some(m => m.status === 'upcoming')) return 'CAN_QUALIFY' as const
    return standing.position <= 3 ? 'WAITING' as const : 'ELIMINATED' as const
  })
  return { egyptTeam, egyptMatches, nextEgyptMatch, egyptGroup, egyptStandings, qualificationStatus }
}
