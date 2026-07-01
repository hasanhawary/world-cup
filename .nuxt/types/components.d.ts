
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

interface _GlobalComponents {
  ActionCard: typeof import("../../components/ActionCard.vue")['default']
  AddToCalendarButton: typeof import("../../components/AddToCalendarButton.vue")['default']
  BracketView: typeof import("../../components/BracketView.vue")['default']
  CountdownTimer: typeof import("../../components/CountdownTimer.vue")['default']
  DebugPanel: typeof import("../../components/DebugPanel.vue")['default']
  EmptyState: typeof import("../../components/EmptyState.vue")['default']
  ErrorState: typeof import("../../components/ErrorState.vue")['default']
  FavoriteCountrySelector: typeof import("../../components/FavoriteCountrySelector.vue")['default']
  FlagIcon: typeof import("../../components/FlagIcon.vue")['default']
  GroupTable: typeof import("../../components/GroupTable.vue")['default']
  LoadingSkeleton: typeof import("../../components/LoadingSkeleton.vue")['default']
  MapFallback: typeof import("../../components/MapFallback.vue")['default']
  MatchCard: typeof import("../../components/MatchCard.vue")['default']
  MatchDetailsHeader: typeof import("../../components/MatchDetailsHeader.vue")['default']
  OfficialWatchLinks: typeof import("../../components/OfficialWatchLinks.vue")['default']
  QRCodeShare: typeof import("../../components/QRCodeShare.vue")['default']
  QualificationScenarioCard: typeof import("../../components/QualificationScenarioCard.vue")['default']
  ShareButton: typeof import("../../components/ShareButton.vue")['default']
  StadiumCard: typeof import("../../components/StadiumCard.vue")['default']
  StageBadge: typeof import("../../components/StageBadge.vue")['default']
  StatusBadge: typeof import("../../components/StatusBadge.vue")['default']
  TeamCard: typeof import("../../components/TeamCard.vue")['default']
  TimezoneDisplay: typeof import("../../components/TimezoneDisplay.vue")['default']
  ToastNotification: typeof import("../../components/ToastNotification.vue")['default']
  WorldCupHero: typeof import("../../components/WorldCupHero.vue")['default']
  CommonDataFreshness: typeof import("../../components/common/DataFreshness.vue")['default']
  CommonFavoriteButton: typeof import("../../components/common/FavoriteButton.vue")['default']
  CommonRefreshButton: typeof import("../../components/common/RefreshButton.vue")['default']
  EgyptQualificationStatus: typeof import("../../components/egypt/QualificationStatus.vue")['default']
  MatchesLiveMatchHero: typeof import("../../components/matches/LiveMatchHero.vue")['default']
  MatchesMatchRow: typeof import("../../components/matches/MatchRow.vue")['default']
  MatchesMatchStatusBadge: typeof import("../../components/matches/MatchStatusBadge.vue")['default']
  MatchesMatchTimeline: typeof import("../../components/matches/MatchTimeline.vue")['default']
  NuxtWelcome: typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']
  NuxtLayout: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
  NuxtErrorBoundary: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
  ClientOnly: typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']
  DevOnly: typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']
  ServerPlaceholder: typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']
  NuxtLink: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']
  NuxtLoadingIndicator: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
  NuxtTime: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
  NuxtRouteAnnouncer: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
  NuxtImg: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
  NuxtPicture: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
  NuxtPage: typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']
  NoScript: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']
  Link: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']
  Base: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']
  Title: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']
  Meta: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']
  Style: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']
  Head: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']
  Html: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']
  Body: typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']
  NuxtIsland: typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']
  LazyActionCard: LazyComponent<typeof import("../../components/ActionCard.vue")['default']>
  LazyAddToCalendarButton: LazyComponent<typeof import("../../components/AddToCalendarButton.vue")['default']>
  LazyBracketView: LazyComponent<typeof import("../../components/BracketView.vue")['default']>
  LazyCountdownTimer: LazyComponent<typeof import("../../components/CountdownTimer.vue")['default']>
  LazyDebugPanel: LazyComponent<typeof import("../../components/DebugPanel.vue")['default']>
  LazyEmptyState: LazyComponent<typeof import("../../components/EmptyState.vue")['default']>
  LazyErrorState: LazyComponent<typeof import("../../components/ErrorState.vue")['default']>
  LazyFavoriteCountrySelector: LazyComponent<typeof import("../../components/FavoriteCountrySelector.vue")['default']>
  LazyFlagIcon: LazyComponent<typeof import("../../components/FlagIcon.vue")['default']>
  LazyGroupTable: LazyComponent<typeof import("../../components/GroupTable.vue")['default']>
  LazyLoadingSkeleton: LazyComponent<typeof import("../../components/LoadingSkeleton.vue")['default']>
  LazyMapFallback: LazyComponent<typeof import("../../components/MapFallback.vue")['default']>
  LazyMatchCard: LazyComponent<typeof import("../../components/MatchCard.vue")['default']>
  LazyMatchDetailsHeader: LazyComponent<typeof import("../../components/MatchDetailsHeader.vue")['default']>
  LazyOfficialWatchLinks: LazyComponent<typeof import("../../components/OfficialWatchLinks.vue")['default']>
  LazyQRCodeShare: LazyComponent<typeof import("../../components/QRCodeShare.vue")['default']>
  LazyQualificationScenarioCard: LazyComponent<typeof import("../../components/QualificationScenarioCard.vue")['default']>
  LazyShareButton: LazyComponent<typeof import("../../components/ShareButton.vue")['default']>
  LazyStadiumCard: LazyComponent<typeof import("../../components/StadiumCard.vue")['default']>
  LazyStageBadge: LazyComponent<typeof import("../../components/StageBadge.vue")['default']>
  LazyStatusBadge: LazyComponent<typeof import("../../components/StatusBadge.vue")['default']>
  LazyTeamCard: LazyComponent<typeof import("../../components/TeamCard.vue")['default']>
  LazyTimezoneDisplay: LazyComponent<typeof import("../../components/TimezoneDisplay.vue")['default']>
  LazyToastNotification: LazyComponent<typeof import("../../components/ToastNotification.vue")['default']>
  LazyWorldCupHero: LazyComponent<typeof import("../../components/WorldCupHero.vue")['default']>
  LazyCommonDataFreshness: LazyComponent<typeof import("../../components/common/DataFreshness.vue")['default']>
  LazyCommonFavoriteButton: LazyComponent<typeof import("../../components/common/FavoriteButton.vue")['default']>
  LazyCommonRefreshButton: LazyComponent<typeof import("../../components/common/RefreshButton.vue")['default']>
  LazyEgyptQualificationStatus: LazyComponent<typeof import("../../components/egypt/QualificationStatus.vue")['default']>
  LazyMatchesLiveMatchHero: LazyComponent<typeof import("../../components/matches/LiveMatchHero.vue")['default']>
  LazyMatchesMatchRow: LazyComponent<typeof import("../../components/matches/MatchRow.vue")['default']>
  LazyMatchesMatchStatusBadge: LazyComponent<typeof import("../../components/matches/MatchStatusBadge.vue")['default']>
  LazyMatchesMatchTimeline: LazyComponent<typeof import("../../components/matches/MatchTimeline.vue")['default']>
  LazyNuxtWelcome: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
  LazyNuxtLayout: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
  LazyNuxtErrorBoundary: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
  LazyClientOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/client-only")['default']>
  LazyDevOnly: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/dev-only")['default']>
  LazyServerPlaceholder: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
  LazyNuxtLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
  LazyNuxtLoadingIndicator: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
  LazyNuxtTime: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
  LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
  LazyNuxtImg: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
  LazyNuxtPicture: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
  LazyNuxtPage: LazyComponent<typeof import("../../node_modules/nuxt/dist/pages/runtime/page")['default']>
  LazyNoScript: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
  LazyLink: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Link']>
  LazyBase: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Base']>
  LazyTitle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Title']>
  LazyMeta: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Meta']>
  LazyStyle: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Style']>
  LazyHead: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Head']>
  LazyHtml: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Html']>
  LazyBody: LazyComponent<typeof import("../../node_modules/nuxt/dist/head/runtime/components")['Body']>
  LazyNuxtIsland: LazyComponent<typeof import("../../node_modules/nuxt/dist/app/components/nuxt-island")['default']>
}

declare module 'vue' {
  export interface GlobalComponents extends _GlobalComponents { }
}

export {}
