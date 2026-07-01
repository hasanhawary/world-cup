import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';
import { h as useState, a as useI18n } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "MatchStatusBadge",
  __ssrInlineRender: true,
  props: {
    status: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const label = computed(() => ({ upcoming: t("match.upcoming"), live: t("match.live"), finished: t("match.finished"), postponed: t("match.postponed"), cancelled: t("match.cancelled"), suspended: t("match.suspended") })[props.status] || props.status);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: ["match-status", `status-${__props.status}`]
      }, _attrs))} data-v-8eb7c455>`);
      if (__props.status === "live") {
        _push(`<span class="live-dot" aria-hidden="true" data-v-8eb7c455></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(label))}</span>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/matches/MatchStatusBadge.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const MatchStatusBadge = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-8eb7c455"]]);
const defaultState = { teams: [], matches: [], hideCompleted: false };
function useFavorites() {
  const state = useState("wc_favorites", () => ({ ...defaultState }));
  function loadFavorites() {
    if (typeof localStorage === "undefined") return;
    const raw = localStorage.getItem("wc_favorites");
    if (!raw) return;
    try {
      state.value = { ...defaultState, ...JSON.parse(raw) };
    } catch {
      state.value = { ...defaultState };
    }
  }
  function saveFavorites() {
    if (typeof localStorage !== "undefined") localStorage.setItem("wc_favorites", JSON.stringify(state.value));
  }
  function listFor(type) {
    return type === "team" ? state.value.teams : state.value.matches;
  }
  function isFavorite(type, id) {
    return listFor(type).includes(id);
  }
  function toggleFavorite(type, id) {
    const key = type === "team" ? "teams" : "matches";
    const set = new Set(state.value[key]);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    state.value = { ...state.value, [key]: [...set] };
    saveFavorites();
  }
  function setHideCompleted(value) {
    state.value = { ...state.value, hideCompleted: value };
    saveFavorites();
  }
  return { favorites: state, loadFavorites, isFavorite, toggleFavorite, setHideCompleted };
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "FavoriteButton",
  __ssrInlineRender: true,
  props: {
    id: {},
    type: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const { isFavorite } = useFavorites();
    const active = computed(() => isFavorite(props.type, props.id));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: "favorite-button",
        "aria-pressed": unref(active),
        "aria-label": __props.label
      }, _attrs))} data-v-db5dba9c><span aria-hidden="true" data-v-db5dba9c>${ssrInterpolate(unref(active) ? "\u2605" : "\u2606")}</span></button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/common/FavoriteButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const FavoriteButton = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-db5dba9c"]]);

export { FavoriteButton as F, MatchStatusBadge as M, useFavorites as u };
//# sourceMappingURL=FavoriteButton-jfb_AUfV.mjs.map
