import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { _ as __nuxt_component_1 } from "./FavoriteCountrySelector-RxJwilIG.js";
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderComponent } from "vue/server-renderer";
import { u as useWorldCupStore, g as getTeamName } from "./worldCupService-5rZ6xJN7.js";
import { u as useFavorites, F as FavoriteButton } from "./FavoriteButton-jfb_AUfV.js";
import { M as MatchTimeline } from "./MatchTimeline-B4-fwJQs.js";
import { a as useI18n, u as useHead } from "../server.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "pinia";
import "./useTimezone-AbzGjom5.js";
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
import "vue-router";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "favorites",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const { favorites: favorites2, isFavorite, toggleFavorite } = useFavorites();
    const showSelector = ref(false);
    const favoriteTeams = computed(() => {
      const codes = new Set([...favorites2.value.teams || [], store.favoriteCountry.code].filter(Boolean));
      return [...codes].map((code) => store.getTeamByCode(code)).filter(Boolean);
    });
    const favoriteMatches = computed(() => store.allMatches.filter((match) => isFavorite("match", match.id) || isFavorite("team", match.homeTeamCode) || isFavorite("team", match.awayTeamCode)));
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function handleFavoriteSelect(data) {
      store.setFavoriteCountry(data.code, data.name, data.flagUrl);
      if (!isFavorite("team", data.code)) toggleFavorite("team", data.code);
      showSelector.value = false;
    }
    useHead({ title: () => `${t("nav.favorites")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_EmptyState = __nuxt_component_2;
      const _component_FavoriteCountrySelector = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "favorites-page" }, _attrs))} data-v-1b73817e><div class="page-heading" data-v-1b73817e><div data-v-1b73817e><h1 data-v-1b73817e>${ssrInterpolate(unref(t)("nav.favorites"))}</h1><p data-v-1b73817e>${ssrInterpolate(unref(t)("favorites.subtitle"))}</p></div><button type="button" class="primary-action" data-v-1b73817e>${ssrInterpolate(unref(t)("country.selectFavorite"))}</button></div><section class="panel" data-v-1b73817e><h2 data-v-1b73817e>${ssrInterpolate(unref(t)("home.favoriteTeams"))}</h2>`);
      if (unref(favoriteTeams).length) {
        _push(`<div class="team-grid" data-v-1b73817e><!--[-->`);
        ssrRenderList(unref(favoriteTeams), (team) => {
          _push(`<article class="team-card" data-v-1b73817e><img${ssrRenderAttr("src", team.flagUrl)}${ssrRenderAttr("alt", teamName(team))} data-v-1b73817e><strong data-v-1b73817e>${ssrInterpolate(teamName(team))}</strong>`);
          _push(ssrRenderComponent(FavoriteButton, {
            id: team.code,
            type: "team",
            label: unref(t)("favorites.team")
          }, null, _parent));
          _push(`</article>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("favorites.emptyTeams"),
          description: unref(t)("favorites.emptyTeamsDesc"),
          icon: "star"
        }, null, _parent));
      }
      _push(`</section><section class="panel" data-v-1b73817e><h2 data-v-1b73817e>${ssrInterpolate(unref(t)("favorites.matches"))}</h2>`);
      if (unref(favoriteMatches).length) {
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(favoriteMatches) }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("favorites.emptyMatches"),
          description: unref(t)("favorites.emptyMatchesDesc"),
          icon: "calendar"
        }, null, _parent));
      }
      _push(`</section>`);
      if (unref(showSelector)) {
        _push(ssrRenderComponent(_component_FavoriteCountrySelector, {
          "is-change": Boolean(unref(store).favoriteCountry.code),
          onClose: ($event) => showSelector.value = false,
          onSelect: handleFavoriteSelect
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/favorites.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const favorites = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-1b73817e"]]);
export {
  favorites as default
};
//# sourceMappingURL=favorites-D_qIudZa.js.map
