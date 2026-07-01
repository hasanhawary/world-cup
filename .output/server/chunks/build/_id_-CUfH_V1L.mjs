import { _ as __nuxt_component_0 } from './nuxt-link-DjmTYe35.mjs';
import { defineComponent, computed, ref, watch, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import { u as useToast } from './useToast-CBgdzzy6.mjs';
import { a as useI18n, b as useRoute, c as useRouter, u as useHead } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { _ as _sfc_main$2 } from './AddToCalendarButton-CkBzUkta.mjs';
import { _ as _sfc_main$3 } from './LoadingSkeleton-CtXqmDxx.mjs';
import { _ as _sfc_main$4 } from './ErrorState-TA8J8RV1.mjs';
import { _ as _sfc_main$5 } from './CountdownTimer-CQ69Bo5A.mjs';
import { _ as _sfc_main$6 } from './GroupTable-BOG8eYft.mjs';
import { u as useFootballRefreshCoordinator, _ as __nuxt_component_2 } from './useFootballRefreshCoordinator-DElVLGiK.mjs';
import { u as useWorldCupStore, g as getTeamName, a as getStadiumField } from './worldCupService-5rZ6xJN7.mjs';
import { F as FavoriteButton, M as MatchStatusBadge } from './FavoriteButton-jfb_AUfV.mjs';
import { u as useTimezone } from './useTimezone-AbzGjom5.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'pinia';
import 'vue-router';
import './useCalendar-Ddoyq5rL.mjs';
import './interval-B-eoyYIk.mjs';
import 'dayjs';
import 'dayjs/plugin/utc.js';
import 'dayjs/plugin/timezone.js';
import 'dayjs/plugin/relativeTime.js';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ShareButton",
  __ssrInlineRender: true,
  props: {
    url: {},
    title: {},
    label: {}
  },
  setup(__props) {
    const { t } = useI18n();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: "share-btn",
        "aria-label": __props.label || unref(t)("match.share")
      }, _attrs))} data-v-7a3f8089><svg class="share-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-7a3f8089><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" data-v-7a3f8089></path></svg><span data-v-7a3f8089>${ssrInterpolate(__props.label || unref(t)("match.share"))}</span></button>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ShareButton.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-7a3f8089"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const route = useRoute();
    useRouter();
    const { formatUserTime, formatEgyptTime } = useTimezone();
    useFootballRefreshCoordinator();
    const matchId = computed(() => String(route.params.id));
    const initialLoading = ref(!store.getMatchById(matchId.value));
    const refreshLoading = ref(false);
    const refreshCooldown = ref(0);
    const match = computed(() => {
      var _a;
      return store.getMatchById(matchId.value) || ((_a = store.fixtureDetail) == null ? void 0 : _a.fixture) || null;
    });
    const homeTeam = computed(() => match.value ? store.getTeamByCode(match.value.homeTeamCode) : void 0);
    const awayTeam = computed(() => match.value ? store.getTeamByCode(match.value.awayTeamCode) : void 0);
    computed(() => store.allTeams.find((t2) => {
      var _a;
      return t2.code === ((_a = match.value) == null ? void 0 : _a.homeTeamCode);
    }));
    computed(() => store.allTeams.find((t2) => {
      var _a;
      return t2.code === ((_a = match.value) == null ? void 0 : _a.awayTeamCode);
    }));
    const events = computed(() => {
      var _a;
      return ((_a = store.fixtureDetail) == null ? void 0 : _a.events) || store.matchEvents.filter((e) => e.matchId === matchId.value);
    });
    const stats = computed(() => {
      var _a;
      return ((_a = store.fixtureDetail) == null ? void 0 : _a.stats) || store.matchStats.filter((s) => s.matchId === matchId.value);
    });
    const isUpcoming = computed(() => match.value && match.value.status !== "live" && match.value.status !== "finished");
    const isLive = computed(() => {
      var _a;
      return ((_a = match.value) == null ? void 0 : _a.status) === "live";
    });
    const isFinished = computed(() => {
      var _a;
      return ((_a = match.value) == null ? void 0 : _a.status) === "finished";
    });
    const minute = computed(() => {
      var _a;
      if (((_a = match.value) == null ? void 0 : _a.status) === "live") return "LIVE";
      return "";
    });
    const scoreDisplay = computed(() => {
      var _a, _b;
      return !match.value ? "" : match.value.status === "live" || match.value.status === "finished" ? `${(_a = match.value.homeScore) != null ? _a : 0} - ${(_b = match.value.awayScore) != null ? _b : 0}` : formatUserTime(match.value.kickoffAtUtc);
    });
    const halfScore = computed(() => {
      var _a, _b;
      if (!match.value || match.value.homeHalfScore == null && match.value.awayHalfScore == null) return null;
      return { home: (_a = match.value.homeHalfScore) != null ? _a : "-", away: (_b = match.value.awayHalfScore) != null ? _b : "-" };
    });
    const penScore = computed(() => {
      var _a, _b;
      if (!match.value || match.value.homeTeamPenalties == null && match.value.awayTeamPenalties == null) return null;
      return { home: (_a = match.value.homeTeamPenalties) != null ? _a : "-", away: (_b = match.value.awayTeamPenalties) != null ? _b : "-" };
    });
    const localKickoff = computed(() => match.value ? formatUserTime(match.value.kickoffAtUtc) : "");
    const egyptKickoff = computed(() => match.value ? formatEgyptTime(match.value.kickoffAtUtc) : "");
    const shareTitle = computed(() => match.value ? `${teamName(homeTeam.value)} vs ${teamName(awayTeam.value)} - ${t("app.worldCup")}` : t("app.worldCup"));
    const capabilities = computed(() => {
      var _a, _b;
      return {
        hasEvents: events.value.length > 0,
        hasStatistics: stats.value.length > 0,
        hasLineups: false,
        hasVenue: Boolean(stadiumField("name")),
        hasReferee: Boolean((_a = match.value) == null ? void 0 : _a.refereeName),
        hasBroadcasts: false,
        hasGroupContext: Boolean(((_b = match.value) == null ? void 0 : _b.group) && groupStandings.value.length),
        hasScoreBreakdown: isFinished.value || isLive.value
      };
    });
    const groupStandings = computed(() => {
      var _a;
      if (!((_a = match.value) == null ? void 0 : _a.group)) return [];
      return store.allStandings.filter((s) => s.group === match.value.group);
    });
    const homePosition = computed(() => {
      var _a, _b;
      if (!((_a = match.value) == null ? void 0 : _a.group)) return null;
      const entry = groupStandings.value.find((s) => {
        var _a2;
        return s.teamCode === ((_a2 = match.value) == null ? void 0 : _a2.homeTeamCode);
      });
      return (_b = entry == null ? void 0 : entry.position) != null ? _b : null;
    });
    const awayPosition = computed(() => {
      var _a, _b;
      if (!((_a = match.value) == null ? void 0 : _a.group)) return null;
      const entry = groupStandings.value.find((s) => {
        var _a2;
        return s.teamCode === ((_a2 = match.value) == null ? void 0 : _a2.awayTeamCode);
      });
      return (_b = entry == null ? void 0 : entry.position) != null ? _b : null;
    });
    const teamContexts = computed(() => {
      if (!match.value) return [];
      const all = store.allMatches;
      return [match.value.homeTeamCode, match.value.awayTeamCode].filter(Boolean).map((code) => {
        const team = store.getTeamByCode(code);
        const teamMatches = all.filter((m) => m.homeTeamCode === code || m.awayTeamCode === code);
        const sorted = teamMatches.sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime());
        const idx = sorted.findIndex((m) => {
          var _a;
          return m.id === ((_a = match.value) == null ? void 0 : _a.id);
        });
        return {
          code,
          name: teamName(team),
          flagUrl: (team == null ? void 0 : team.flagUrl) || "",
          prevMatch: idx > 0 ? sorted[idx - 1] : null,
          nextMatch: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null
        };
      });
    });
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumField(field) {
      if (!match.value) return "";
      const stadium = store.getStadiumById(match.value.stadiumId);
      return getStadiumField(stadium, field, locale.value);
    }
    function relativeTime(utc) {
      const seconds = Math.max(0, Math.floor((Date.now() - new Date(utc).getTime()) / 1e3));
      if (seconds < 60) return t("dataState.updatedSecondsAgo", { count: seconds });
      if (seconds < 3600) return t("dataState.updatedMinutesAgo", { count: Math.floor(seconds / 60) });
      return new Intl.DateTimeFormat(locale.value, { dateStyle: "medium", timeStyle: "short" }).format(new Date(utc));
    }
    async function loadDetails() {
      if (!match.value) initialLoading.value = true;
      try {
        await store.loadFixtureDetails(matchId.value);
      } catch {
      } finally {
        initialLoading.value = false;
      }
    }
    watch(() => route.params.id, () => {
      initialLoading.value = !store.getMatchById(String(route.params.id));
      loadDetails();
    });
    useHead({ title: computed(() => match.value ? `${teamName(homeTeam.value)} vs ${teamName(awayTeam.value)} - ${t("match.matchDetails")}` : t("match.matchDetails")) });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ShareButton = __nuxt_component_1;
      const _component_AddToCalendarButton = _sfc_main$2;
      const _component_LoadingSkeleton = _sfc_main$3;
      const _component_ErrorState = _sfc_main$4;
      const _component_CountdownTimer = _sfc_main$5;
      const _component_GroupTable = _sfc_main$6;
      const _component_ToastNotification = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "match-center" }, _attrs))} data-v-a6117071><div class="match-header-bar" data-v-a6117071>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/matches",
        class: "back-link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("match.backToMatches"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("match.backToMatches")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="header-actions" data-v-a6117071><button type="button" class="${ssrRenderClass([{ spinning: unref(refreshLoading) }, "refresh-btn"])}"${ssrIncludeBooleanAttr(unref(refreshLoading) || unref(refreshCooldown) > 0) ? " disabled" : ""}${ssrRenderAttr("title", unref(refreshCooldown) > 0 ? `${unref(t)("actions.wait")} ${unref(refreshCooldown)}s` : unref(t)("actions.refresh"))} data-v-a6117071><span class="refresh-icon" data-v-a6117071>\u27F3</span>`);
      if (unref(refreshCooldown) > 0) {
        _push(`<span class="cooldown-badge" data-v-a6117071>${ssrInterpolate(unref(refreshCooldown))}s</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</button>`);
      _push(ssrRenderComponent(FavoriteButton, {
        id: unref(matchId),
        type: "match",
        label: unref(t)("favorites.match")
      }, null, _parent));
      _push(ssrRenderComponent(_component_ShareButton, {
        url: `/matches/${unref(matchId)}`,
        title: unref(shareTitle),
        label: unref(t)("match.shareMatch")
      }, null, _parent));
      if (unref(isUpcoming)) {
        _push(ssrRenderComponent(_component_AddToCalendarButton, {
          "home-team": teamName(unref(homeTeam)),
          "away-team": teamName(unref(awayTeam)),
          "kickoff-at-utc": unref(match).kickoffAtUtc,
          stadium: stadiumField("name"),
          city: stadiumField("city"),
          stage: unref(match).stage,
          label: unref(t)("match.addToCalendar"),
          variant: "solid"
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (unref(initialLoading)) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (!unref(match)) {
        _push(`<div class="empty-detail" data-v-a6117071>`);
        _push(ssrRenderComponent(_component_ErrorState, {
          message: unref(t)("match.matchNotFound"),
          retry: loadDetails
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!--[--><div class="scoreboard-hero" data-v-a6117071><div class="team-col home" data-v-a6117071>`);
        if ((_a = unref(homeTeam)) == null ? void 0 : _a.flagUrl) {
          _push(`<img${ssrRenderAttr("src", unref(homeTeam).flagUrl)}${ssrRenderAttr("alt", teamName(unref(homeTeam)))} class="team-crest" data-v-a6117071>`);
        } else {
          _push(`<span class="team-crest-fallback" data-v-a6117071>${ssrInterpolate((_b = teamName(unref(homeTeam))) == null ? void 0 : _b.charAt(0))}</span>`);
        }
        _push(`<h1 class="team-name" data-v-a6117071>${ssrInterpolate(teamName(unref(homeTeam)) || unref(t)("match.tbd"))}</h1>`);
        if (unref(homePosition) != null) {
          _push(`<span class="group-pos" data-v-a6117071>${ssrInterpolate(unref(t)("standings.pos"))} ${ssrInterpolate(unref(homePosition))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="score-col" data-v-a6117071>`);
        _push(ssrRenderComponent(MatchStatusBadge, {
          status: unref(match).status
        }, null, _parent));
        _push(`<div class="score-main" data-v-a6117071>${ssrInterpolate(unref(scoreDisplay))}</div>`);
        if (unref(halfScore)) {
          _push(`<div class="score-half" data-v-a6117071>${ssrInterpolate(unref(t)("match.htScore", { home: unref(halfScore).home, away: unref(halfScore).away }))}</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(penScore)) {
          _push(`<div class="score-pen" data-v-a6117071>${ssrInterpolate(unref(t)("match.penaltyScore", { home: unref(penScore).home, away: unref(penScore).away }))}</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(match).status === "live" && unref(minute)) {
          _push(`<div class="live-minute" data-v-a6117071>${ssrInterpolate(unref(t)("match.minute", { minute: unref(minute) }))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="kickoff-info" data-v-a6117071><div class="tz-row" data-v-a6117071>${ssrInterpolate(unref(localKickoff))}</div><div class="tz-row cairo" data-v-a6117071>${ssrInterpolate(unref(t)("times.egypt"))}: ${ssrInterpolate(unref(egyptKickoff))}</div></div>`);
        if (unref(isUpcoming)) {
          _push(`<div class="countdown-section" data-v-a6117071>`);
          _push(ssrRenderComponent(_component_CountdownTimer, {
            "target-utc": unref(match).kickoffAtUtc
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="team-col away" data-v-a6117071>`);
        if ((_c = unref(awayTeam)) == null ? void 0 : _c.flagUrl) {
          _push(`<img${ssrRenderAttr("src", unref(awayTeam).flagUrl)}${ssrRenderAttr("alt", teamName(unref(awayTeam)))} class="team-crest" data-v-a6117071>`);
        } else {
          _push(`<span class="team-crest-fallback" data-v-a6117071>${ssrInterpolate((_d = teamName(unref(awayTeam))) == null ? void 0 : _d.charAt(0))}</span>`);
        }
        _push(`<h1 class="team-name" data-v-a6117071>${ssrInterpolate(teamName(unref(awayTeam)) || unref(t)("match.tbd"))}</h1>`);
        if (unref(awayPosition) != null) {
          _push(`<span class="group-pos" data-v-a6117071>${ssrInterpolate(unref(t)("standings.pos"))} ${ssrInterpolate(unref(awayPosition))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
        if (unref(match).status === "live" || unref(match).status === "finished") {
          _push(`<div class="detail-grid" data-v-a6117071>`);
          if (unref(capabilities).hasScoreBreakdown) {
            _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("match.scoreBreakdown"))}</h2><div class="score-table" data-v-a6117071><div class="score-row header" data-v-a6117071><span data-v-a6117071></span><span data-v-a6117071>${ssrInterpolate(teamName(unref(homeTeam)))}</span><span data-v-a6117071>${ssrInterpolate(teamName(unref(awayTeam)))}</span></div><div class="score-row" data-v-a6117071><span data-v-a6117071>${ssrInterpolate(unref(t)("match.fullTime"))}</span><span data-v-a6117071>${ssrInterpolate((_e = unref(match).homeScore) != null ? _e : 0)}</span><span data-v-a6117071>${ssrInterpolate((_f = unref(match).awayScore) != null ? _f : 0)}</span></div>`);
            if (unref(halfScore)) {
              _push(`<div class="score-row" data-v-a6117071><span data-v-a6117071>${ssrInterpolate(unref(t)("match.halfTime"))}</span><span data-v-a6117071>${ssrInterpolate(unref(halfScore).home)}</span><span data-v-a6117071>${ssrInterpolate(unref(halfScore).away)}</span></div>`);
            } else {
              _push(`<!---->`);
            }
            if (unref(match).homeExtraScore != null) {
              _push(`<div class="score-row" data-v-a6117071><span data-v-a6117071>${ssrInterpolate(unref(t)("match.extraTime"))}</span><span data-v-a6117071>${ssrInterpolate(unref(match).homeExtraScore)}</span><span data-v-a6117071>${ssrInterpolate(unref(match).awayExtraScore)}</span></div>`);
            } else {
              _push(`<!---->`);
            }
            if (unref(penScore)) {
              _push(`<div class="score-row" data-v-a6117071><span data-v-a6117071>${ssrInterpolate(unref(t)("match.penalties"))}</span><span data-v-a6117071>${ssrInterpolate(unref(penScore).home)}</span><span data-v-a6117071>${ssrInterpolate(unref(penScore).away)}</span></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("match.matchInformation"))}</h2><dl data-v-a6117071>`);
          if (unref(match).stage) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.stage"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).group ? `${unref(t)("groups.group")} ${unref(match).group}` : unref(t)(`stage.${unref(match).stage}`))}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).matchday != null) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.matchday"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).matchday)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).refereeName) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.referee"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).refereeName)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).attendance != null) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.attendance"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).attendance.toLocaleString(unref(locale)))}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).competitionName) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.competition"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).competitionName)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).lastUpdated) {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("dataState.lastUpdated"))}</dt><dd data-v-a6117071>${ssrInterpolate(relativeTime(unref(match).lastUpdated))}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(match).status === "finished") {
            _push(`<div data-v-a6117071><dt data-v-a6117071>${ssrInterpolate(unref(t)("match.result"))}</dt><dd data-v-a6117071>${ssrInterpolate(unref(match).homeScore != null ? `${teamName(unref(homeTeam))} ${unref(match).homeScore} - ${unref(match).awayScore} ${teamName(unref(awayTeam))}` : unref(t)("match.tbd"))}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</dl></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="detail-grid" data-v-a6117071>`);
        if (unref(groupStandings).length) {
          _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(unref(match).group)} ${ssrInterpolate(unref(t)("standings.title"))}</h2>`);
          _push(ssrRenderComponent(_component_GroupTable, {
            standings: unref(groupStandings),
            "highlight-team": unref(match).homeTeamCode
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(teamContexts).length) {
          _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("match.teamContext"))}</h2><!--[-->`);
          ssrRenderList(unref(teamContexts), (ctx) => {
            _push(`<div class="team-context-card" data-v-a6117071><div class="tc-header" data-v-a6117071><img${ssrRenderAttr("src", ctx.flagUrl)}${ssrRenderAttr("alt", ctx.name)} class="tc-flag" data-v-a6117071><strong data-v-a6117071>${ssrInterpolate(ctx.name)}</strong></div><div class="tc-grid" data-v-a6117071>`);
            if (ctx.prevMatch) {
              _push(`<div class="tc-item" data-v-a6117071><span class="tc-label" data-v-a6117071>${ssrInterpolate(unref(t)("match.previousMatch"))}</span>`);
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: `/matches/${ctx.prevMatch.id}`,
                class: "tc-value"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  var _a2, _b2, _c2, _d2;
                  if (_push2) {
                    _push2(`${ssrInterpolate(ctx.prevMatch.homeTeamCode)} ${ssrInterpolate((_a2 = ctx.prevMatch.homeScore) != null ? _a2 : "-")} - ${ssrInterpolate((_b2 = ctx.prevMatch.awayScore) != null ? _b2 : "-")} ${ssrInterpolate(ctx.prevMatch.awayTeamCode)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(ctx.prevMatch.homeTeamCode) + " " + toDisplayString((_c2 = ctx.prevMatch.homeScore) != null ? _c2 : "-") + " - " + toDisplayString((_d2 = ctx.prevMatch.awayScore) != null ? _d2 : "-") + " " + toDisplayString(ctx.prevMatch.awayTeamCode), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`</div>`);
            } else {
              _push(`<!---->`);
            }
            if (ctx.nextMatch) {
              _push(`<div class="tc-item" data-v-a6117071><span class="tc-label" data-v-a6117071>${ssrInterpolate(unref(t)("match.nextMatch"))}</span>`);
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: `/matches/${ctx.nextMatch.id}`,
                class: "tc-value"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(`${ssrInterpolate(ctx.nextMatch.homeTeamCode)} vs ${ssrInterpolate(ctx.nextMatch.awayTeamCode)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(ctx.nextMatch.homeTeamCode) + " vs " + toDisplayString(ctx.nextMatch.awayTeamCode), 1)
                    ];
                  }
                }),
                _: 2
              }, _parent));
              _push(`</div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(capabilities).hasEvents && unref(events).length) {
          _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("match.matchTimeline"))}</h2><div class="event-list" data-v-a6117071><!--[-->`);
          ssrRenderList(unref(events), (event) => {
            _push(`<div class="event-row" data-v-a6117071><strong data-v-a6117071>${ssrInterpolate(event.minute)}&#39;</strong><span data-v-a6117071>${ssrInterpolate(event.playerName)}</span><small data-v-a6117071>${ssrInterpolate(event.additionalInfo || event.type)}</small></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(capabilities).hasStatistics && unref(stats).length) {
          _push(`<div class="panel" data-v-a6117071><h2 data-v-a6117071>${ssrInterpolate(unref(t)("match.matchStatistics"))}</h2><div class="stat-list" data-v-a6117071><!--[-->`);
          ssrRenderList(unref(stats), (stat) => {
            _push(`<div class="stat-row" data-v-a6117071><span data-v-a6117071>${ssrInterpolate(stat.teamCode)}</span><strong data-v-a6117071>${ssrInterpolate(stat.possession)}%</strong></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      }
      _push(ssrRenderComponent(_component_ToastNotification, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/matches/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a6117071"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-CUfH_V1L.mjs.map
