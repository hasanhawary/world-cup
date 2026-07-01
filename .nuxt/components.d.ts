
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const ActionCard: typeof import("../components/ActionCard.vue")['default']
export const AddToCalendarButton: typeof import("../components/AddToCalendarButton.vue")['default']
export const BracketView: typeof import("../components/BracketView.vue")['default']
export const CountdownTimer: typeof import("../components/CountdownTimer.vue")['default']
export const DebugPanel: typeof import("../components/DebugPanel.vue")['default']
export const EmptyState: typeof import("../components/EmptyState.vue")['default']
export const ErrorState: typeof import("../components/ErrorState.vue")['default']
export const FavoriteCountrySelector: typeof import("../components/FavoriteCountrySelector.vue")['default']
export const FlagIcon: typeof import("../components/FlagIcon.vue")['default']
export const GroupTable: typeof import("../components/GroupTable.vue")['default']
export const LoadingSkeleton: typeof import("../components/LoadingSkeleton.vue")['default']
export const MapFallback: typeof import("../components/MapFallback.vue")['default']
export const MatchCard: typeof import("../components/MatchCard.vue")['default']
export const MatchDetailsHeader: typeof import("../components/MatchDetailsHeader.vue")['default']
export const OfficialWatchLinks: typeof import("../components/OfficialWatchLinks.vue")['default']
export const QRCodeShare: typeof import("../components/QRCodeShare.vue")['default']
export const QualificationScenarioCard: typeof import("../components/QualificationScenarioCard.vue")['default']
export const ShareButton: typeof import("../components/ShareButton.vue")['default']
export const StadiumCard: typeof import("../components/StadiumCard.vue")['default']
export const StageBadge: typeof import("../components/StageBadge.vue")['default']
export const StatusBadge: typeof import("../components/StatusBadge.vue")['default']
export const TeamCard: typeof import("../components/TeamCard.vue")['default']
export const TimezoneDisplay: typeof import("../components/TimezoneDisplay.vue")['default']
export const ToastNotification: typeof import("../components/ToastNotification.vue")['default']
export const WorldCupHero: typeof import("../components/WorldCupHero.vue")['default']
export const CommonDataFreshness: typeof import("../components/common/DataFreshness.vue")['default']
export const CommonFavoriteButton: typeof import("../components/common/FavoriteButton.vue")['default']
export const CommonRefreshButton: typeof import("../components/common/RefreshButton.vue")['default']
export const EgyptQualificationStatus: typeof import("../components/egypt/QualificationStatus.vue")['default']
export const MatchesLiveMatchHero: typeof import("../components/matches/LiveMatchHero.vue")['default']
export const MatchesMatchRow: typeof import("../components/matches/MatchRow.vue")['default']
export const MatchesMatchStatusBadge: typeof import("../components/matches/MatchStatusBadge.vue")['default']
export const MatchesMatchTimeline: typeof import("../components/matches/MatchTimeline.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyActionCard: LazyComponent<typeof import("../components/ActionCard.vue")['default']>
export const LazyAddToCalendarButton: LazyComponent<typeof import("../components/AddToCalendarButton.vue")['default']>
export const LazyBracketView: LazyComponent<typeof import("../components/BracketView.vue")['default']>
export const LazyCountdownTimer: LazyComponent<typeof import("../components/CountdownTimer.vue")['default']>
export const LazyDebugPanel: LazyComponent<typeof import("../components/DebugPanel.vue")['default']>
export const LazyEmptyState: LazyComponent<typeof import("../components/EmptyState.vue")['default']>
export const LazyErrorState: LazyComponent<typeof import("../components/ErrorState.vue")['default']>
export const LazyFavoriteCountrySelector: LazyComponent<typeof import("../components/FavoriteCountrySelector.vue")['default']>
export const LazyFlagIcon: LazyComponent<typeof import("../components/FlagIcon.vue")['default']>
export const LazyGroupTable: LazyComponent<typeof import("../components/GroupTable.vue")['default']>
export const LazyLoadingSkeleton: LazyComponent<typeof import("../components/LoadingSkeleton.vue")['default']>
export const LazyMapFallback: LazyComponent<typeof import("../components/MapFallback.vue")['default']>
export const LazyMatchCard: LazyComponent<typeof import("../components/MatchCard.vue")['default']>
export const LazyMatchDetailsHeader: LazyComponent<typeof import("../components/MatchDetailsHeader.vue")['default']>
export const LazyOfficialWatchLinks: LazyComponent<typeof import("../components/OfficialWatchLinks.vue")['default']>
export const LazyQRCodeShare: LazyComponent<typeof import("../components/QRCodeShare.vue")['default']>
export const LazyQualificationScenarioCard: LazyComponent<typeof import("../components/QualificationScenarioCard.vue")['default']>
export const LazyShareButton: LazyComponent<typeof import("../components/ShareButton.vue")['default']>
export const LazyStadiumCard: LazyComponent<typeof import("../components/StadiumCard.vue")['default']>
export const LazyStageBadge: LazyComponent<typeof import("../components/StageBadge.vue")['default']>
export const LazyStatusBadge: LazyComponent<typeof import("../components/StatusBadge.vue")['default']>
export const LazyTeamCard: LazyComponent<typeof import("../components/TeamCard.vue")['default']>
export const LazyTimezoneDisplay: LazyComponent<typeof import("../components/TimezoneDisplay.vue")['default']>
export const LazyToastNotification: LazyComponent<typeof import("../components/ToastNotification.vue")['default']>
export const LazyWorldCupHero: LazyComponent<typeof import("../components/WorldCupHero.vue")['default']>
export const LazyCommonDataFreshness: LazyComponent<typeof import("../components/common/DataFreshness.vue")['default']>
export const LazyCommonFavoriteButton: LazyComponent<typeof import("../components/common/FavoriteButton.vue")['default']>
export const LazyCommonRefreshButton: LazyComponent<typeof import("../components/common/RefreshButton.vue")['default']>
export const LazyEgyptQualificationStatus: LazyComponent<typeof import("../components/egypt/QualificationStatus.vue")['default']>
export const LazyMatchesLiveMatchHero: LazyComponent<typeof import("../components/matches/LiveMatchHero.vue")['default']>
export const LazyMatchesMatchRow: LazyComponent<typeof import("../components/matches/MatchRow.vue")['default']>
export const LazyMatchesMatchStatusBadge: LazyComponent<typeof import("../components/matches/MatchStatusBadge.vue")['default']>
export const LazyMatchesMatchTimeline: LazyComponent<typeof import("../components/matches/MatchTimeline.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
