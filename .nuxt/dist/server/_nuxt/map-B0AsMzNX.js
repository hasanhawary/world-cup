import { a as useI18n, b as useRoute, c as useRouter, u as useHead, _ as __nuxt_component_0 } from "../server.mjs";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { defineComponent, ref, computed, watch, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrRenderTeleport } from "vue/server-renderer";
import { u as useWorldCupStore, g as getTeamName, a as getStadiumField } from "./worldCupService-5rZ6xJN7.js";
import { D as DataFreshness } from "./DataFreshness-BayXYpQb.js";
import { M as MatchTimeline } from "./MatchTimeline-B4-fwJQs.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "vue-router";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
import "./FavoriteButton-jfb_AUfV.js";
import "./useTimezone-AbzGjom5.js";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
const verifiedStadiums = [
  {
    id: "1",
    nameEn: "SoFi Stadium",
    nameAr: "ملعب سوفي",
    city: "Inglewood",
    country: "United States",
    latitude: 33.9536,
    longitude: -118.3387,
    capacity: 70240,
    aliases: ["Sofi Stadium", "SoFi", "sofi-stadium"]
  },
  {
    id: "2",
    nameEn: "MetLife Stadium",
    nameAr: "ملعب متلايف",
    city: "East Rutherford",
    country: "United States",
    latitude: 40.8135,
    longitude: -74.0745,
    capacity: 82500,
    aliases: ["MetLife", "Metlife Stadium", "metlife-stadium"]
  },
  {
    id: "3",
    nameEn: "AT&T Stadium",
    nameAr: "ملعب آي تي آند تي",
    city: "Arlington",
    country: "United States",
    latitude: 32.7474,
    longitude: -97.094,
    capacity: 8e4,
    aliases: ["ATT Stadium", "AT&T Stadium", "ATT", "at-t-stadium"]
  },
  {
    id: "4",
    nameEn: "Hard Rock Stadium",
    nameAr: "ملعب هارد روك",
    city: "Miami Gardens",
    country: "United States",
    latitude: 25.9583,
    longitude: -80.2389,
    capacity: 64767,
    aliases: ["Hard Rock", "hard-rock-stadium"]
  },
  {
    id: "5",
    nameEn: "Estadio Azteca",
    nameAr: "استاد أزتيكا",
    city: "Mexico City",
    country: "Mexico",
    latitude: 19.3027,
    longitude: -99.1507,
    capacity: 83e3,
    aliases: ["Azteca", "estadio-azteca", "Estadio Azteca"]
  },
  {
    id: "6",
    nameEn: "BMO Field",
    nameAr: "ملعب بي إم أو",
    city: "Toronto",
    country: "Canada",
    latitude: 43.6326,
    longitude: -79.4186,
    capacity: 3e4,
    aliases: ["BMO", "bmo-field", "BMO Field"]
  },
  {
    id: "7",
    nameEn: "Mercedes-Benz Stadium",
    nameAr: "ملعب مرسيدس بنز",
    city: "Atlanta",
    country: "United States",
    latitude: 33.755,
    longitude: -84.4008,
    capacity: 71e3,
    aliases: ["Mercedes-Benz", "mercedes-benz-stadium", "Mercedes Benz Stadium"]
  },
  {
    id: "8",
    nameEn: "Gillette Stadium",
    nameAr: "ملعب جيليت",
    city: "Foxborough",
    country: "United States",
    latitude: 42.0909,
    longitude: -71.2643,
    capacity: 65878,
    aliases: ["Gillette", "gillette-stadium"]
  },
  {
    id: "9",
    nameEn: "NRG Stadium",
    nameAr: "ملعب إن آر جي",
    city: "Houston",
    country: "United States",
    latitude: 29.6847,
    longitude: -95.4107,
    capacity: 72220,
    aliases: ["NRG", "nrg-stadium", "NRG Stadium"]
  },
  {
    id: "10",
    nameEn: "Allegiant Stadium",
    nameAr: "ملعب أليجانت",
    city: "Las Vegas",
    country: "United States",
    latitude: 36.0907,
    longitude: -115.1833,
    capacity: 65e3,
    aliases: ["Allegiant", "allegiant-stadium"]
  },
  {
    id: "11",
    nameEn: "Levi's Stadium",
    nameAr: "ملعب ليفاي",
    city: "Santa Clara",
    country: "United States",
    latitude: 37.4032,
    longitude: -121.9699,
    capacity: 68500,
    aliases: ["Levi's", "levis-stadium", "Levi Stadium"]
  },
  {
    id: "12",
    nameEn: "Lumen Field",
    nameAr: "ملعب لومن",
    city: "Seattle",
    country: "United States",
    latitude: 47.5952,
    longitude: -122.3316,
    capacity: 68740,
    aliases: ["Lumen", "lumen-field"]
  },
  {
    id: "13",
    nameEn: "Estadio BBVA",
    nameAr: "ملعب بي بي في إيه",
    city: "Monterrey",
    country: "Mexico",
    latitude: 25.6694,
    longitude: -100.2441,
    capacity: 53500,
    aliases: ["BBVA", "estadio-bbva", "Estadio BBVA"]
  },
  {
    id: "14",
    nameEn: "Estadio AKRON",
    nameAr: "ملعب أكرون",
    city: "Guadalajara",
    country: "Mexico",
    latitude: 20.6811,
    longitude: -103.4638,
    capacity: 49325,
    aliases: ["AKRON", "estadio-akron", "Estadio AKRON"]
  },
  {
    id: "15",
    nameEn: "BC Place",
    nameAr: "ملعب بي سي",
    city: "Vancouver",
    country: "Canada",
    latitude: 49.2766,
    longitude: -123.112,
    capacity: 54500,
    aliases: ["BC Place", "bc-place"]
  },
  {
    id: "16",
    nameEn: "Arrowhead Stadium",
    nameAr: "ملعب أروهيد",
    city: "Kansas City",
    country: "United States",
    latitude: 39.0489,
    longitude: -94.4839,
    capacity: 76416,
    aliases: ["Arrowhead", "arrowhead-stadium"]
  }
];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "map",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale, dir } = useI18n();
    const store = useWorldCupStore();
    const route = useRoute();
    const router = useRouter();
    const selectedDate = ref("");
    const selectedTeam = ref("");
    const selectedStadium = ref(null);
    ref(null);
    ref(null);
    computed(() => {
      return verifiedStadiums.map((vs) => ({
        id: vs.id,
        name: { en: vs.nameEn, ar: vs.nameAr },
        slug: vs.id,
        city: { en: vs.city, ar: vs.city },
        country: { en: vs.country, ar: vs.country },
        capacity: vs.capacity,
        latitude: vs.latitude,
        longitude: vs.longitude,
        imageUrl: null
      }));
    });
    const stadiumMatches = computed(() => {
      if (!selectedStadium.value) return [];
      const alias = selectedStadium.value?.name?.en?.toLowerCase() || "";
      return store.allMatches.filter((m) => {
        if (!m.stadiumId) return false;
        const vs = verifiedStadiums.find((s) => s.id === m.stadiumId);
        if (vs) return vs.nameEn.toLowerCase() === alias || vs.aliases.some((a) => a.toLowerCase() === alias);
        return m.stadiumId === selectedStadium.value?.id;
      });
    });
    const stadiumMatchCount = computed(() => stadiumMatches.value.length);
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumField(field) {
      return getStadiumField(selectedStadium.value ?? void 0, field, locale.value);
    }
    watch([selectedTeam, selectedDate], () => {
      router.replace({ query: { ...route.query, team: selectedTeam.value || void 0, date: selectedDate.value || void 0 } });
    });
    useHead({ title: () => `${t("map.title")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      const _component_EmptyState = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "map-page" }, _attrs))} data-v-7f2767d9><div class="page-heading" data-v-7f2767d9><div data-v-7f2767d9><h1 data-v-7f2767d9>${ssrInterpolate(unref(t)("map.title"))}</h1><p data-v-7f2767d9>${ssrInterpolate(unref(t)("map.subtitle"))}</p></div>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(`</div><div class="map-controls" data-v-7f2767d9><input${ssrRenderAttr("value", unref(selectedDate))} type="date"${ssrRenderAttr("aria-label", unref(t)("match.pickDate"))} data-v-7f2767d9><select${ssrRenderAttr("value", unref(selectedTeam))} data-v-7f2767d9><option value="" data-v-7f2767d9>${ssrInterpolate(unref(t)("match.allTeams"))}</option><!--[-->`);
      ssrRenderList(unref(store).allTeams, (team) => {
        _push(`<option${ssrRenderAttr("value", team.code)} data-v-7f2767d9>${ssrInterpolate(teamName(team))}</option>`);
      });
      _push(`<!--]--></select><button type="button" class="${ssrRenderClass({ active: unref(selectedTeam) === "EGY" })}" data-v-7f2767d9>${ssrInterpolate(unref(t)("map.highlightEgypt"))}</button><button type="button"${ssrRenderAttr("title", unref(t)("map.resetView"))} data-v-7f2767d9>⟲</button><button type="button" data-v-7f2767d9>${ssrInterpolate(unref(t)("match.reset"))}</button></div><div class="map-shell" data-v-7f2767d9>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {
        fallback: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="map-loading" data-v-7f2767d9${_scopeId}>${ssrInterpolate(unref(t)("map.loading"))}</div>`);
          } else {
            return [
              createVNode("div", { class: "map-loading" }, toDisplayString(unref(t)("map.loading")), 1)
            ];
          }
        })
      }, _parent));
      _push(`</div>`);
      ssrRenderTeleport(_push, (_push2) => {
        if (unref(selectedStadium)) {
          _push2(`<div class="drawer-backdrop" data-v-7f2767d9><aside class="stadium-drawer"${ssrRenderAttr("dir", unref(dir))}${ssrRenderAttr("lang", unref(locale))} role="dialog"${ssrRenderAttr("aria-label", stadiumField("name"))} tabindex="-1" data-v-7f2767d9><div class="drawer-header" data-v-7f2767d9><button type="button" class="close-button"${ssrRenderAttr("aria-label", unref(t)("actions.close"))} data-v-7f2767d9>×</button></div><div class="stadium-icon" data-v-7f2767d9>${ssrInterpolate(stadiumField("name")?.charAt(0))}</div><h2 data-v-7f2767d9>${ssrInterpolate(stadiumField("name"))}</h2><p class="stadium-location" data-v-7f2767d9>${ssrInterpolate(stadiumField("city"))}, ${ssrInterpolate(stadiumField("country"))}</p>`);
          if (unref(selectedStadium).capacity) {
            _push2(`<p class="stadium-capacity" data-v-7f2767d9>${ssrInterpolate(unref(t)("stadiums.capacity"))}: ${ssrInterpolate(unref(selectedStadium).capacity.toLocaleString(unref(locale)))}</p>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`<div class="stadium-matches" data-v-7f2767d9><h3 data-v-7f2767d9>${ssrInterpolate(unref(t)("stadiums.matchesAt", { name: stadiumField("name") }))}</h3>`);
          if (unref(stadiumMatchCount) > 0) {
            _push2(`<p class="match-count" data-v-7f2767d9>${ssrInterpolate(unref(stadiumMatchCount))} ${ssrInterpolate(unref(t)("map.matches"))}</p>`);
          } else {
            _push2(`<!---->`);
          }
          if (unref(stadiumMatches).length) {
            _push2(ssrRenderComponent(MatchTimeline, { matches: unref(stadiumMatches) }, null, _parent));
          } else {
            _push2(ssrRenderComponent(_component_EmptyState, {
              inline: "",
              title: unref(t)("stadiums.noMatches"),
              icon: "calendar"
            }, null, _parent));
          }
          _push2(`</div></aside></div>`);
        } else {
          _push2(`<!---->`);
        }
      }, "body", false, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/map.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const map = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7f2767d9"]]);
export {
  map as default
};
//# sourceMappingURL=map-B0AsMzNX.js.map
