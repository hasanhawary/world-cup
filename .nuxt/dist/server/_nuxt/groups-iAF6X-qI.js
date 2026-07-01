import { _ as _sfc_main$1 } from "./LoadingSkeleton-CtXqmDxx.js";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { _ as _sfc_main$2 } from "./GroupTable-BOG8eYft.js";
import { computed, defineComponent, ref, watch, resolveComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from "vue/server-renderer";
import { u as useWorldCupStore, g as getTeamName } from "./worldCupService-5rZ6xJN7.js";
import { D as DataFreshness } from "./DataFreshness-BayXYpQb.js";
import { a as useI18n, b as useRoute, u as useHead } from "../server.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "vue-router";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
function useStandings() {
  const store = useWorldCupStore();
  function getGroupStandings(groupId) {
    return store.allStandings.filter((s) => s.group === groupId).sort((a, b) => a.position - b.position);
  }
  const thirdPlaceRanking = computed(() => store.allStandings.filter((s) => s.position === 3).sort((a, b) => b.points - a.points || b.goalsDifference - a.goalsDifference || b.goalsFor - a.goalsFor));
  return { getGroupStandings, thirdPlaceRanking };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "groups",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const route = useRoute();
    const { getGroupStandings, thirdPlaceRanking } = useStandings();
    const selectedGroup = ref("");
    const selectedTeam = ref("");
    watch(() => store.allGroups, (groups2) => {
      if (!selectedGroup.value && groups2.length) selectedGroup.value = String(route.query.group || groups2[0].id);
    }, { immediate: true });
    const selectedStandings = computed(() => getGroupStandings(selectedGroup.value));
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    useHead({ title: () => `${t("groups.title")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RefreshButton = resolveComponent("RefreshButton");
      const _component_LoadingSkeleton = _sfc_main$1;
      const _component_EmptyState = __nuxt_component_2;
      const _component_GroupTable = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "groups-page" }, _attrs))} data-v-9a85ad43><div class="page-heading" data-v-9a85ad43><div data-v-9a85ad43><h1 data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.title"))}</h1><p data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.subtitle"))}</p></div>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(ssrRenderComponent(_component_RefreshButton, {
        "resource-key": "standings",
        fetcher: () => unref(store).loadAllData(true)
      }, null, _parent));
      _push(`</div>`);
      if (unref(store).allGroups.length) {
        _push(`<div class="group-selector" role="tablist"${ssrRenderAttr("aria-label", unref(t)("groups.title"))} data-v-9a85ad43><!--[-->`);
        ssrRenderList(unref(store).allGroups, (group) => {
          _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(selectedGroup) === group.id)} class="${ssrRenderClass({ active: unref(selectedGroup) === group.id })}" data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(group.id)}</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(store).loading) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (!unref(store).allGroups.length) {
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("groups.noVerifiedGroups"),
          icon: "table"
        }, null, _parent));
      } else {
        _push(`<div class="tables-grid" data-v-9a85ad43><section class="panel main-table" data-v-9a85ad43><h2 data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(unref(selectedGroup))}</h2><div class="table-scroll" data-v-9a85ad43>`);
        if (unref(selectedStandings).length) {
          _push(ssrRenderComponent(_component_GroupTable, {
            standings: unref(selectedStandings),
            "highlight-team": unref(selectedTeam) || unref(store).favoriteCountry.code || void 0
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div></section><aside class="panel side-panel" data-v-9a85ad43><h2 data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.pathHighlight"))}</h2><select class="team-select" data-v-9a85ad43><option value="" data-v-9a85ad43${ssrIncludeBooleanAttr(Array.isArray(unref(selectedTeam)) ? ssrLooseContain(unref(selectedTeam), "") : ssrLooseEqual(unref(selectedTeam), "")) ? " selected" : ""}>${ssrInterpolate(unref(t)("match.allTeams"))}</option><!--[-->`);
        ssrRenderList(unref(store).allTeams, (team) => {
          _push(`<option${ssrRenderAttr("value", team.code)} data-v-9a85ad43${ssrIncludeBooleanAttr(Array.isArray(unref(selectedTeam)) ? ssrLooseContain(unref(selectedTeam), team.code) : ssrLooseEqual(unref(selectedTeam), team.code)) ? " selected" : ""}>${ssrInterpolate(teamName(team))}</option>`);
        });
        _push(`<!--]--></select><p class="muted" data-v-9a85ad43>${ssrInterpolate(unref(selectedTeam) ? unref(t)("groups.selectedTeamHint") : unref(t)("groups.selectTeamHint"))}</p></aside><section class="panel third-place" data-v-9a85ad43><h2 data-v-9a85ad43>${ssrInterpolate(unref(t)("groups.bestThird"))}</h2>`);
        if (unref(thirdPlaceRanking).length) {
          _push(`<div class="table-scroll" data-v-9a85ad43>`);
          _push(ssrRenderComponent(_component_GroupTable, {
            standings: unref(thirdPlaceRanking),
            "highlight-team": unref(selectedTeam) || void 0
          }, null, _parent));
          _push(`</div>`);
        } else {
          _push(ssrRenderComponent(_component_EmptyState, {
            inline: "",
            title: unref(t)("groups.noThirdPlace"),
            icon: "table"
          }, null, _parent));
        }
        _push(`</section></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/groups.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const groups = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-9a85ad43"]]);
export {
  groups as default
};
//# sourceMappingURL=groups-iAF6X-qI.js.map
