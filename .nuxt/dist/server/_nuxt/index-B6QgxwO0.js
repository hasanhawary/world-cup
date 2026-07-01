import { _ as _sfc_main$1 } from "./LoadingSkeleton-CtXqmDxx.js";
import { _ as _sfc_main$2 } from "./ErrorState-TA8J8RV1.js";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { defineComponent, ref, computed, watch, resolveComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderClass, ssrRenderList, ssrIncludeBooleanAttr } from "vue/server-renderer";
import { u as useWorldCupStore, g as getTeamName, a as getStadiumField } from "./worldCupService-5rZ6xJN7.js";
import { D as DataFreshness } from "./DataFreshness-BayXYpQb.js";
import { M as MatchTimeline } from "./MatchTimeline-B4-fwJQs.js";
import { a as useI18n, b as useRoute, c as useRouter, u as useHead } from "../server.mjs";
import { u as useFavorites } from "./FavoriteButton-jfb_AUfV.js";
import { u as useLiveMatches } from "./useLiveMatches-CeE89XGw.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "./useTimezone-AbzGjom5.js";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "vue-router";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
import "./interval-B-eoyYIk.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const route = useRoute();
    const router = useRouter();
    const { favorites, isFavorite } = useFavorites();
    useLiveMatches();
    const searchQuery = ref("");
    const filterStatus = ref("");
    const filterGroup = ref("");
    const filterStage = ref("");
    const filterStadium = ref("");
    const filterTeam = ref("");
    const selectedDate = ref("");
    const favoritesOnly = ref(false);
    const hideCompleted = ref(favorites.value.hideCompleted);
    const stages = ["group", "round_of_32", "round_of_16", "quarter_final", "semi_final", "third_place", "final"];
    const today = computed(() => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date()));
    const yesterday = computed(() => {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() - 1);
      return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    });
    const tomorrow = computed(() => {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() + 1);
      return new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    });
    watch(selectedDate, (val) => {
      router.replace({ query: val ? { ...route.query, date: val } : { ...route.query, date: void 0 } });
    });
    const filteredMatches = computed(() => {
      const localDateFormatter = new Intl.DateTimeFormat("en-CA", { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
      const query = searchQuery.value.trim().toLowerCase();
      let result = [...store.allMatches];
      if (filterStatus.value) result = result.filter((match) => match.status === filterStatus.value);
      if (filterGroup.value) result = result.filter((match) => match.group === filterGroup.value);
      if (filterStage.value) result = result.filter((match) => match.stage === filterStage.value);
      if (filterStadium.value) result = result.filter((match) => match.stadiumId === filterStadium.value);
      if (filterTeam.value) result = result.filter((match) => match.homeTeamCode === filterTeam.value || match.awayTeamCode === filterTeam.value);
      if (selectedDate.value) result = result.filter((match) => localDateFormatter.format(new Date(match.kickoffAtUtc)) === selectedDate.value);
      if (query) result = result.filter((match) => [teamName(getTeam(match.homeTeamCode)), teamName(getTeam(match.awayTeamCode)), match.homeTeamCode, match.awayTeamCode].some((value) => value.toLowerCase().includes(query)));
      if (favoritesOnly.value) result = result.filter((match) => isFavorite("match", match.id) || isFavorite("team", match.homeTeamCode) || isFavorite("team", match.awayTeamCode));
      if (hideCompleted.value) result = result.filter((match) => match.status !== "finished");
      return result.sort((a, b) => Number(isFavorite("match", b.id)) - Number(isFavorite("match", a.id)) || new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime());
    });
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumName(stadium) {
      return getStadiumField(stadium, "name", locale.value);
    }
    useHead({ title: () => `${t("match.allMatches")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RefreshButton = resolveComponent("RefreshButton");
      const _component_LoadingSkeleton = _sfc_main$1;
      const _component_ErrorState = _sfc_main$2;
      const _component_EmptyState = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "matches-page" }, _attrs))} data-v-8afdf778><div class="page-heading" data-v-8afdf778><div data-v-8afdf778><h1 data-v-8afdf778>${ssrInterpolate(unref(t)("match.allMatches"))}</h1><p data-v-8afdf778>${ssrInterpolate(unref(t)("match.timelineDescription"))}</p></div>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(ssrRenderComponent(_component_RefreshButton, {
        "resource-key": "fixtures",
        fetcher: () => unref(store).loadAllData(true)
      }, null, _parent));
      _push(`</div><form class="filters" data-v-8afdf778><div class="date-controls" role="group"${ssrRenderAttr("aria-label", unref(t)("match.dateControls"))} data-v-8afdf778><button type="button" class="${ssrRenderClass({ active: unref(selectedDate) === unref(yesterday) })}" data-v-8afdf778>${ssrInterpolate(unref(t)("match.yesterday"))}</button><button type="button" class="${ssrRenderClass({ active: unref(selectedDate) === unref(today) })}" data-v-8afdf778>${ssrInterpolate(unref(t)("match.today"))}</button><button type="button" class="${ssrRenderClass({ active: unref(selectedDate) === unref(tomorrow) })}" data-v-8afdf778>${ssrInterpolate(unref(t)("match.tomorrow"))}</button><input${ssrRenderAttr("value", unref(selectedDate))} type="date"${ssrRenderAttr("aria-label", unref(t)("match.pickDate"))} data-v-8afdf778>`);
      if (unref(selectedDate)) {
        _push(`<button type="button" class="clear-date"${ssrRenderAttr("title", unref(t)("match.clearDate"))} data-v-8afdf778>×</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="filter-grid" data-v-8afdf778><input${ssrRenderAttr("value", unref(searchQuery))} type="search"${ssrRenderAttr("placeholder", unref(t)("match.searchByTeam"))} data-v-8afdf778><select${ssrRenderAttr("value", unref(filterStatus))}${ssrRenderAttr("aria-label", unref(t)("match.allStatus"))} data-v-8afdf778><option value="" data-v-8afdf778>${ssrInterpolate(unref(t)("match.allStatus"))}</option><option value="live" data-v-8afdf778>${ssrInterpolate(unref(t)("match.live"))}</option><option value="upcoming" data-v-8afdf778>${ssrInterpolate(unref(t)("match.upcoming"))}</option><option value="finished" data-v-8afdf778>${ssrInterpolate(unref(t)("match.finished"))}</option></select><select${ssrRenderAttr("value", unref(filterGroup))}${ssrRenderAttr("aria-label", unref(t)("match.allGroups"))} data-v-8afdf778><option value="" data-v-8afdf778>${ssrInterpolate(unref(t)("match.allGroups"))}</option><!--[-->`);
      ssrRenderList(unref(store).allGroups, (group) => {
        _push(`<option${ssrRenderAttr("value", group.id)} data-v-8afdf778>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(group.id)}</option>`);
      });
      _push(`<!--]--></select><select${ssrRenderAttr("value", unref(filterStage))}${ssrRenderAttr("aria-label", unref(t)("match.allStages"))} data-v-8afdf778><option value="" data-v-8afdf778>${ssrInterpolate(unref(t)("match.allStages"))}</option><!--[-->`);
      ssrRenderList(stages, (stage) => {
        _push(`<option${ssrRenderAttr("value", stage)} data-v-8afdf778>${ssrInterpolate(unref(t)(`stage.${stage}`))}</option>`);
      });
      _push(`<!--]--></select><select${ssrRenderAttr("value", unref(filterStadium))}${ssrRenderAttr("aria-label", unref(t)("match.allStadiums"))} data-v-8afdf778><option value="" data-v-8afdf778>${ssrInterpolate(unref(t)("match.allStadiums"))}</option><!--[-->`);
      ssrRenderList(unref(store).allStadiums, (s) => {
        _push(`<option${ssrRenderAttr("value", s.id)} data-v-8afdf778>${ssrInterpolate(stadiumName(s))}</option>`);
      });
      _push(`<!--]--></select><select${ssrRenderAttr("value", unref(filterTeam))}${ssrRenderAttr("aria-label", unref(t)("match.team"))} data-v-8afdf778><option value="" data-v-8afdf778>${ssrInterpolate(unref(t)("match.allTeams"))}</option><!--[-->`);
      ssrRenderList(unref(store).allTeams, (team) => {
        _push(`<option${ssrRenderAttr("value", team.code)} data-v-8afdf778>${ssrInterpolate(teamName(team))}</option>`);
      });
      _push(`<!--]--></select></div><div class="toggle-row" data-v-8afdf778><label class="checkbox-label" data-v-8afdf778><input${ssrIncludeBooleanAttr(unref(favoritesOnly)) ? " checked" : ""} type="checkbox" data-v-8afdf778> ${ssrInterpolate(unref(t)("favorites.only"))}</label><label class="checkbox-label" data-v-8afdf778><input${ssrIncludeBooleanAttr(unref(hideCompleted)) ? " checked" : ""} type="checkbox" data-v-8afdf778> ${ssrInterpolate(unref(t)("favorites.hideCompleted"))}</label><button type="button" data-v-8afdf778>${ssrInterpolate(unref(t)("match.reset"))}</button></div></form>`);
      if (unref(store).loading) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (unref(store).error) {
        _push(ssrRenderComponent(_component_ErrorState, {
          message: unref(store).error,
          retry: () => unref(store).loadAllData(true)
        }, null, _parent));
      } else if (unref(filteredMatches).length === 0) {
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("match.noMatches"),
          description: unref(t)("match.adjustFilters"),
          icon: "search"
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(filteredMatches) }, null, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/matches/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8afdf778"]]);
export {
  index as default
};
//# sourceMappingURL=index-B6QgxwO0.js.map
