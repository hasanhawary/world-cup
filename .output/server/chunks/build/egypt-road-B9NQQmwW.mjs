import { _ as _sfc_main$2 } from './CountdownTimer-CQ69Bo5A.mjs';
import { _ as _sfc_main$3 } from './AddToCalendarButton-CkBzUkta.mjs';
import { _ as __nuxt_component_2 } from './EmptyState-CZIvJbYS.mjs';
import { _ as _sfc_main$4 } from './GroupTable-BOG8eYft.mjs';
import { defineComponent, computed, resolveComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { u as useWorldCupStore, a as getStadiumField, g as getTeamName } from './worldCupService-5rZ6xJN7.mjs';
import { D as DataFreshness } from './DataFreshness-BayXYpQb.mjs';
import { F as FavoriteButton } from './FavoriteButton-jfb_AUfV.mjs';
import { a as useI18n, u as useHead } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import { a as MatchRow, M as MatchTimeline } from './MatchTimeline-B4-fwJQs.mjs';
import { u as useTimezone } from './useTimezone-AbzGjom5.mjs';
import './useCalendar-Ddoyq5rL.mjs';
import './useToast-CBgdzzy6.mjs';
import 'vue-router';
import 'pinia';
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
import 'dayjs';
import 'dayjs/plugin/utc.js';
import 'dayjs/plugin/timezone.js';
import 'dayjs/plugin/relativeTime.js';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "QualificationStatus",
  __ssrInlineRender: true,
  props: {
    status: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const title = computed(() => t(`qualification.status.${props.status}`));
    const explanation = computed(() => t(`qualification.explanation.${props.status}`));
    const statusClass = computed(() => `status-${props.status.toLowerCase()}`);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["qualification-status", unref(statusClass)]
      }, _attrs))} data-v-371bb0d3><strong data-v-371bb0d3>${ssrInterpolate(unref(title))}</strong><p data-v-371bb0d3>${ssrInterpolate(unref(explanation))}</p></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/egypt/QualificationStatus.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const QualificationStatus = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-371bb0d3"]]);
function useEgypt() {
  const store = useWorldCupStore();
  const egyptTeam = computed(() => store.getTeamByCode("EGY") || null);
  const egyptMatches = computed(() => store.egyptMatches);
  const nextEgyptMatch = computed(() => store.nextEgyptMatch);
  const egyptGroup = computed(() => {
    var _a, _b;
    return ((_a = egyptTeam.value) == null ? void 0 : _a.group) || ((_b = egyptMatches.value.find((m) => m.group)) == null ? void 0 : _b.group) || "";
  });
  const egyptStandings = computed(() => store.allStandings.filter((s) => s.group === egyptGroup.value).sort((a, b) => a.position - b.position));
  const qualificationStatus = computed(() => {
    const standing = egyptStandings.value.find((s) => s.teamCode === "EGY");
    if (!standing || standing.played === 0) return "NOT_AVAILABLE";
    if (standing.qualified) return "QUALIFIED";
    if (egyptMatches.value.some((m) => m.status === "upcoming")) return "CAN_QUALIFY";
    return standing.position <= 3 ? "WAITING" : "ELIMINATED";
  });
  return { egyptTeam, egyptMatches, nextEgyptMatch, egyptGroup, egyptStandings, qualificationStatus };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "egypt-road",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const { formatUserTime, formatEgyptTime } = useTimezone();
    const { egyptTeam, egyptMatches, nextEgyptMatch, egyptStandings, qualificationStatus } = useEgypt();
    const previousResults = computed(() => egyptMatches.value.filter((match) => match.status === "finished"));
    const upcomingEgyptMatches = computed(() => egyptMatches.value.filter((match) => match.status !== "finished"));
    const egyptGoalsFor = computed(() => previousResults.value.reduce((total, match) => total + (match.homeTeamCode === "EGY" ? match.homeScore || 0 : match.awayScore || 0), 0));
    const egyptGoalsAgainst = computed(() => previousResults.value.reduce((total, match) => total + (match.homeTeamCode === "EGY" ? match.awayScore || 0 : match.homeScore || 0), 0));
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function getStadium(id) {
      return store.getStadiumById(id);
    }
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumField(id, field) {
      return getStadiumField(getStadium(id), field, locale.value);
    }
    useHead({ title: () => `${t("egypt.title")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_RefreshButton = resolveComponent("RefreshButton");
      const _component_CountdownTimer = _sfc_main$2;
      const _component_AddToCalendarButton = _sfc_main$3;
      const _component_EmptyState = __nuxt_component_2;
      const _component_GroupTable = _sfc_main$4;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "egypt-page" }, _attrs))} data-v-4acce5d3><header class="egypt-hero" data-v-4acce5d3>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(ssrRenderComponent(_component_RefreshButton, {
        "resource-key": "bootstrap",
        fetcher: () => unref(store).loadAllData(true)
      }, null, _parent));
      _push(`<div class="hero-main" data-v-4acce5d3>`);
      if ((_a = unref(egyptTeam)) == null ? void 0 : _a.flagUrl) {
        _push(`<img${ssrRenderAttr("src", unref(egyptTeam).flagUrl)}${ssrRenderAttr("alt", unref(t)("egypt.egypt"))} data-v-4acce5d3>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div data-v-4acce5d3><p data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.nationalTeam"))}</p><h1 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.title"))}</h1></div></div></header><section class="section" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.nextMatch"))}</h2>`);
      if (unref(nextEgyptMatch)) {
        _push(`<div class="next-grid" data-v-4acce5d3>`);
        _push(ssrRenderComponent(MatchRow, {
          match: unref(nextEgyptMatch),
          "home-team": getTeam(unref(nextEgyptMatch).homeTeamCode),
          "away-team": getTeam(unref(nextEgyptMatch).awayTeamCode),
          stadium: getStadium(unref(nextEgyptMatch).stadiumId)
        }, null, _parent));
        _push(`<div class="side-panel" data-v-4acce5d3>`);
        _push(ssrRenderComponent(_component_CountdownTimer, {
          "target-utc": unref(nextEgyptMatch).kickoffAtUtc,
          label: unref(t)("egypt.untilNextMatch")
        }, null, _parent));
        _push(`<div class="time-stack" data-v-4acce5d3><span data-v-4acce5d3>${ssrInterpolate(unref(t)("times.yourTimezone"))}: ${ssrInterpolate(unref(formatUserTime)(unref(nextEgyptMatch).kickoffAtUtc))}</span><span data-v-4acce5d3>${ssrInterpolate(unref(t)("times.egypt"))}: ${ssrInterpolate(unref(formatEgyptTime)(unref(nextEgyptMatch).kickoffAtUtc))} (Africa/Cairo)</span></div><div class="action-row" data-v-4acce5d3>`);
        _push(ssrRenderComponent(_component_AddToCalendarButton, {
          "home-team": teamName(getTeam(unref(nextEgyptMatch).homeTeamCode)),
          "away-team": teamName(getTeam(unref(nextEgyptMatch).awayTeamCode)),
          "kickoff-at-utc": unref(nextEgyptMatch).kickoffAtUtc,
          stadium: stadiumField(unref(nextEgyptMatch).stadiumId, "name"),
          city: stadiumField(unref(nextEgyptMatch).stadiumId, "city"),
          stage: unref(nextEgyptMatch).stage
        }, null, _parent));
        _push(ssrRenderComponent(FavoriteButton, {
          id: unref(nextEgyptMatch).id,
          type: "match",
          label: unref(t)("favorites.match")
        }, null, _parent));
        _push(`</div></div></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("egypt.noVerifiedMatch"),
          description: unref(t)("dataState.no-data"),
          icon: "calendar"
        }, null, _parent));
      }
      _push(`</section><section class="section two-column" data-v-4acce5d3><div class="panel" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.groupStandings"))}</h2>`);
      if (unref(egyptStandings).length) {
        _push(ssrRenderComponent(_component_GroupTable, {
          standings: unref(egyptStandings),
          "highlight-team": "EGY"
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("groups.noVerifiedGroups"),
          description: unref(t)("qualification.unavailable"),
          icon: "table"
        }, null, _parent));
      }
      _push(`</div><div class="panel" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("qualification.title"))}</h2>`);
      _push(ssrRenderComponent(QualificationStatus, { status: unref(qualificationStatus) }, null, _parent));
      _push(`</div></section><section class="section two-column" data-v-4acce5d3><div class="panel" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.previousResults"))}</h2>`);
      if (unref(previousResults).length) {
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(previousResults) }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("egypt.noPreviousResults"),
          description: unref(t)("match.providerUnavailable"),
          icon: "clock"
        }, null, _parent));
      }
      _push(`</div><div class="panel" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.upcomingMatches"))}</h2>`);
      if (unref(upcomingEgyptMatches).length) {
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(upcomingEgyptMatches) }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("egypt.noUpcomingVerified"),
          description: unref(t)("match.providerUnavailable"),
          icon: "calendar"
        }, null, _parent));
      }
      _push(`</div></section><section class="section" data-v-4acce5d3><div class="panel" data-v-4acce5d3><h2 data-v-4acce5d3>${ssrInterpolate(unref(t)("egypt.tournamentStatistics"))}</h2><div class="stats-grid" data-v-4acce5d3><div data-v-4acce5d3><strong data-v-4acce5d3>${ssrInterpolate(unref(previousResults).length)}</strong><span data-v-4acce5d3>${ssrInterpolate(unref(t)("standings.played"))}</span></div><div data-v-4acce5d3><strong data-v-4acce5d3>${ssrInterpolate(unref(egyptGoalsFor))}</strong><span data-v-4acce5d3>${ssrInterpolate(unref(t)("standings.goalsFor"))}</span></div><div data-v-4acce5d3><strong data-v-4acce5d3>${ssrInterpolate(unref(egyptGoalsAgainst))}</strong><span data-v-4acce5d3>${ssrInterpolate(unref(t)("standings.goalsAgainst"))}</span></div></div></div></section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/egypt-road.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const egyptRoad = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-4acce5d3"]]);

export { egyptRoad as default };
//# sourceMappingURL=egypt-road-B9NQQmwW.mjs.map
