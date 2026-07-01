import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import { u as useWorldCupStore, g as getTeamName, a as getStadiumField } from './worldCupService-5rZ6xJN7.mjs';
import { M as MatchStatusBadge, F as FavoriteButton } from './FavoriteButton-jfb_AUfV.mjs';
import { a as useI18n, c as useRouter } from './server.mjs';
import { u as useTimezone } from './useTimezone-AbzGjom5.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "MatchRow",
  __ssrInlineRender: true,
  props: {
    match: {},
    homeTeam: {},
    awayTeam: {},
    stadium: {}
  },
  setup(__props) {
    const props = __props;
    useRouter();
    const { t, locale } = useI18n();
    const { formatUserTime, getUserTimezone } = useTimezone();
    const isScored = computed(() => props.match.status === "finished" || props.match.status === "live");
    const score = computed(() => {
      var _a, _b;
      return `${(_a = props.match.homeScore) != null ? _a : 0} - ${(_b = props.match.awayScore) != null ? _b : 0}`;
    });
    const separator = computed(() => isScored.value ? score.value : t("match.vs"));
    const scoreOrTime = computed(() => isScored.value ? score.value : formatUserTime(props.match.kickoffAtUtc, "HH:mm"));
    const showTimezone = computed(() => !isScored.value);
    const timeZone = computed(() => isScored.value ? "" : getUserTimezone());
    const stageLabel = computed(() => props.match.group ? `${t("groups.group")} ${props.match.group}` : t(`stage.${props.match.stage}`));
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumField(field) {
      return getStadiumField(props.stadium, field, locale.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      _push(`<article${ssrRenderAttrs(mergeProps({
        class: ["match-row", { "is-live": __props.match.status === "live", "is-placeholder": !__props.homeTeam && !__props.awayTeam }]
      }, _attrs))} data-v-be76ec11><button type="button" class="match-clickable"${ssrRenderAttr("aria-label", `${teamName(__props.homeTeam) || unref(t)("match.tbd")} vs ${teamName(__props.awayTeam) || unref(t)("match.tbd")}`)} data-v-be76ec11><div class="match-time" data-v-be76ec11><strong data-v-be76ec11>${ssrInterpolate(unref(scoreOrTime))}</strong>`);
      if (unref(showTimezone)) {
        _push(`<span data-v-be76ec11>${ssrInterpolate(unref(timeZone))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="match-teams" data-v-be76ec11><span class="team home" data-v-be76ec11>`);
      if ((_a = __props.homeTeam) == null ? void 0 : _a.flagUrl) {
        _push(`<img${ssrRenderAttr("src", __props.homeTeam.flagUrl)}${ssrRenderAttr("alt", teamName(__props.homeTeam))} data-v-be76ec11>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="team-name" data-v-be76ec11>${ssrInterpolate(teamName(__props.homeTeam) || unref(t)("match.tbd"))}</span></span><span class="separator" data-v-be76ec11>${ssrInterpolate(unref(separator))}</span><span class="team away" data-v-be76ec11>`);
      if ((_b = __props.awayTeam) == null ? void 0 : _b.flagUrl) {
        _push(`<img${ssrRenderAttr("src", __props.awayTeam.flagUrl)}${ssrRenderAttr("alt", teamName(__props.awayTeam))} data-v-be76ec11>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<span class="team-name" data-v-be76ec11>${ssrInterpolate(teamName(__props.awayTeam) || unref(t)("match.tbd"))}</span></span></div><div class="match-meta" data-v-be76ec11>`);
      _push(ssrRenderComponent(MatchStatusBadge, {
        status: __props.match.status
      }, null, _parent));
      _push(`<span class="stage-label" data-v-be76ec11>${ssrInterpolate(unref(stageLabel))}</span>`);
      if (__props.stadium) {
        _push(`<span class="venue-label" data-v-be76ec11>${ssrInterpolate(stadiumField("name"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></button><span class="favorite-wrapper" data-v-be76ec11>`);
      _push(ssrRenderComponent(FavoriteButton, {
        id: __props.match.id,
        type: "match",
        label: unref(t)("favorites.match")
      }, null, _parent));
      _push(`</span></article>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/matches/MatchRow.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const MatchRow = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-be76ec11"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "MatchTimeline",
  __ssrInlineRender: true,
  props: {
    matches: {}
  },
  setup(__props) {
    const props = __props;
    const store = useWorldCupStore();
    const { locale } = useI18n();
    const grouped = computed(() => {
      const formatter = new Intl.DateTimeFormat("en-CA", { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
      const labelFormatter = new Intl.DateTimeFormat(locale.value, { weekday: "long", month: "long", day: "numeric" });
      const map = /* @__PURE__ */ new Map();
      for (const match of props.matches) {
        const key = formatter.format(new Date(match.kickoffAtUtc));
        map.set(key, [...map.get(key) || [], match]);
      }
      return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, matches]) => ({
        date,
        label: labelFormatter.format(new Date(matches[0].kickoffAtUtc)),
        matches
      }));
    });
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function getStadium(id) {
      return store.getStadiumById(id);
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "timeline-card" }, _attrs))} data-v-c76e7c38><!--[-->`);
      ssrRenderList(unref(grouped), (group) => {
        _push(`<div class="timeline-day" data-v-c76e7c38><h2 data-v-c76e7c38>${ssrInterpolate(group.label)}</h2><div class="timeline-list" data-v-c76e7c38><!--[-->`);
        ssrRenderList(group.matches, (match) => {
          _push(ssrRenderComponent(MatchRow, {
            key: match.id,
            match,
            "home-team": getTeam(match.homeTeamCode),
            "away-team": getTeam(match.awayTeamCode),
            stadium: getStadium(match.stadiumId)
          }, null, _parent));
        });
        _push(`<!--]--></div></div>`);
      });
      _push(`<!--]--></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/matches/MatchTimeline.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const MatchTimeline = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c76e7c38"]]);

export { MatchTimeline as M, MatchRow as a };
//# sourceMappingURL=MatchTimeline-B4-fwJQs.mjs.map
