import { _ as _sfc_main$2 } from "./LoadingSkeleton-CtXqmDxx.js";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { defineComponent, computed, mergeProps, unref, useSSRContext, ref } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderStyle, ssrRenderAttr, ssrRenderComponent, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { u as useWorldCupStore, g as getTeamName } from "./worldCupService-5rZ6xJN7.js";
import { u as useTimezone } from "./useTimezone-AbzGjom5.js";
import { useRouter } from "vue-router";
import { a as useI18n, u as useHead } from "../server.mjs";
import { D as DataFreshness } from "./DataFreshness-BayXYpQb.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "pinia";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "BracketView",
  __ssrInlineRender: true,
  props: {
    matches: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const store = useWorldCupStore();
    const { formatUserTime } = useTimezone();
    useRouter();
    const roundOrder = ["round_of_32", "round_of_16", "quarter_final", "semi_final", "third_place", "final"];
    const roundLabels = [t("bracket.round32"), t("bracket.round16"), t("bracket.quarterFinals"), t("bracket.semiFinals"), t("bracket.thirdPlace"), t("bracket.final")];
    const groupedMatches = computed(() => {
      return roundOrder.map((round) => props.matches.filter((m) => m.round === round).sort((a, b) => a.matchIndex - b.matchIndex));
    });
    const rounds = computed(() => groupedMatches.value.filter((r) => r.length > 0).length);
    function getTeamFlag(code) {
      return store.getTeamByCode(code)?.flagUrl || "";
    }
    function formatTime(utc) {
      return formatUserTime(utc);
    }
    function getMarginTop(roundIdx, matchIdx) {
      if (roundIdx === 0) return "0";
      const prevCount = groupedMatches.value[roundIdx - 1]?.length || 0;
      const currentCount = groupedMatches.value[roundIdx]?.length || 0;
      if (currentCount === 0) return "0";
      const ratio = prevCount / currentCount;
      if (ratio <= 1) return `${matchIdx * 20}px`;
      return `${matchIdx * 40}px`;
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "relative flex justify-center items-center",
        style: { minHeight: `${unref(rounds) * 80 + 40}px` }
      }, _attrs))}><div class="flex gap-6 sm:gap-8 overflow-x-auto pb-4"><!--[-->`);
      ssrRenderList(unref(groupedMatches), (roundMatches, roundIdx) => {
        _push(`<div class="flex flex-col gap-4"><div class="text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold text-center mb-2">${ssrInterpolate(roundLabels[roundIdx])}</div><!--[-->`);
        ssrRenderList(roundMatches, (match, matchIdx) => {
          _push(`<div class="glass rounded-xl p-3 min-w-[180px] sm:min-w-[220px] transition-all hover:bg-white/10 cursor-pointer" style="${ssrRenderStyle({ marginTop: getMarginTop(roundIdx, matchIdx) })}"><div class="flex items-center justify-between gap-2 mb-1.5"><div class="flex items-center gap-1.5 min-w-0 flex-1">`);
          if (match.homeTeamCode) {
            _push(`<img${ssrRenderAttr("src", getTeamFlag(match.homeTeamCode))} class="w-4 h-4 rounded-full object-cover flex-shrink-0">`);
          } else {
            _push(`<span class="w-4 h-4 rounded-full bg-white/10 flex-shrink-0"></span>`);
          }
          _push(`<span class="text-xs truncate">${ssrInterpolate(match.homeTeamCode ? unref(getTeamName)(match.homeTeamCode) : match.homeLabel)}</span></div><span class="text-xs font-bold tabular-nums">${ssrInterpolate(match.homeScore !== null ? match.homeScore : "-")}</span></div><div class="flex items-center justify-between gap-2"><div class="flex items-center gap-1.5 min-w-0 flex-1">`);
          if (match.awayTeamCode) {
            _push(`<img${ssrRenderAttr("src", getTeamFlag(match.awayTeamCode))} class="w-4 h-4 rounded-full object-cover flex-shrink-0">`);
          } else {
            _push(`<span class="w-4 h-4 rounded-full bg-white/10 flex-shrink-0"></span>`);
          }
          _push(`<span class="text-xs truncate">${ssrInterpolate(match.awayTeamCode ? unref(getTeamName)(match.awayTeamCode) : match.awayLabel)}</span></div><span class="text-xs font-bold tabular-nums">${ssrInterpolate(match.awayScore !== null ? match.awayScore : "-")}</span></div>`);
          if (match.kickoffAtUtc) {
            _push(`<div class="mt-1.5 text-[10px] text-[#a2a1e0]">${ssrInterpolate(formatTime(match.kickoffAtUtc))}</div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/BracketView.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "bracket",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const highlightTeam = ref("");
    const zoom = ref(1);
    const highlightedMatches = computed(() => store.allBracket);
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    useHead({ title: () => `${t("bracket.title")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LoadingSkeleton = _sfc_main$2;
      const _component_EmptyState = __nuxt_component_2;
      const _component_BracketView = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "bracket-page" }, _attrs))} data-v-42d38957><div class="page-heading" data-v-42d38957><div data-v-42d38957><h1 data-v-42d38957>${ssrInterpolate(unref(t)("bracket.title"))}</h1><p data-v-42d38957>${ssrInterpolate(unref(t)("bracket.subtitle"))}</p></div>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(`</div><div class="toolbar" data-v-42d38957><select data-v-42d38957><option value="" data-v-42d38957${ssrIncludeBooleanAttr(Array.isArray(unref(highlightTeam)) ? ssrLooseContain(unref(highlightTeam), "") : ssrLooseEqual(unref(highlightTeam), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("match.allTeams"))}</option><!--[-->`);
      ssrRenderList(unref(store).allTeams, (team) => {
        _push(`<option${ssrRenderAttr("value", team.code)} data-v-42d38957${ssrIncludeBooleanAttr(Array.isArray(unref(highlightTeam)) ? ssrLooseContain(unref(highlightTeam), team.code) : ssrLooseEqual(unref(highlightTeam), team.code)) ? " selected" : ""}>${ssrInterpolate(teamName(team))}</option>`);
      });
      _push(`<!--]--></select><button type="button" data-v-42d38957>−</button><button type="button" data-v-42d38957>+</button></div>`);
      if (unref(store).loading) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (!unref(store).allBracket.length) {
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("bracket.noData"),
          description: unref(t)("bracket.noFakeAssignments"),
          icon: "bracket"
        }, null, _parent));
      } else {
        _push(`<div class="bracket-shell" style="${ssrRenderStyle({ "--bracket-zoom": unref(zoom) })}" data-v-42d38957>`);
        _push(ssrRenderComponent(_component_BracketView, { matches: unref(highlightedMatches) }, null, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/bracket.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const bracket = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-42d38957"]]);
export {
  bracket as default
};
//# sourceMappingURL=bracket-CK8SRHAE.js.map
