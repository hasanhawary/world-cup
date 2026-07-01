import { useSSRContext, defineComponent, ref, computed, unref } from 'vue';
import { ssrRenderTeleport, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useWorldCupStore, g as getTeamName } from './worldCupService-5rZ6xJN7.mjs';
import { a as useI18n } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "FavoriteCountrySelector",
  __ssrInlineRender: true,
  props: {
    isChange: { type: Boolean }
  },
  emits: ["close", "select"],
  setup(__props, { emit: __emit }) {
    const { t, locale, dir } = useI18n();
    const store = useWorldCupStore();
    const search = ref("");
    const selected = ref(null);
    const teams = computed(() => store.allTeams);
    const filteredTeams = computed(() => {
      if (!search.value) return teams.value;
      const s = search.value.toLowerCase();
      return teams.value.filter((t2) => {
        const name = getTeamName(t2, locale.value).toLowerCase();
        return name.includes(s) || t2.code.toLowerCase().includes(s);
      });
    });
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="fixed inset-0 z-[100] flex items-center justify-center p-4" data-v-806156de><div class="absolute inset-0 bg-black/60 backdrop-blur-sm" data-v-806156de></div><div class="relative glass rounded-2xl p-6 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-in"${ssrRenderAttr("dir", unref(dir))}${ssrRenderAttr("lang", unref(locale))} data-v-806156de><div class="text-center mb-6" data-v-806156de>`);
        if (__props.isChange) {
          _push2(`<div class="text-xs text-[#a2a1e0] uppercase tracking-wider mb-2" data-v-806156de>${ssrInterpolate(unref(t)("country.selectNew"))}</div>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<h2 class="text-xl font-bold text-white" data-v-806156de>${ssrInterpolate(__props.isChange ? unref(t)("country.changeFavorite") : unref(t)("country.pickTeam"))}</h2><p class="text-sm text-[#a2a1e0] mt-1" data-v-806156de>${ssrInterpolate(__props.isChange ? unref(t)("country.chooseNew") : unref(t)("country.chooseFavorite"))}</p></div><div class="relative mb-4" data-v-806156de><svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a2a1e0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-806156de><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" data-v-806156de></path></svg><input${ssrRenderAttr("value", unref(search))} type="text"${ssrRenderAttr("placeholder", unref(t)("country.searchTeams"))} class="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#a2a1e0] focus:outline-none focus:border-worldcup-500/50 transition-colors" data-v-806156de></div><div class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1" data-v-806156de><!--[-->`);
        ssrRenderList(unref(filteredTeams), (team) => {
          var _a;
          _push2(`<button class="${ssrRenderClass([((_a = unref(selected)) == null ? void 0 : _a.code) === team.code ? "bg-worldcup-500/20 border-2 border-worldcup-500/50" : "bg-white/5 border-2 border-transparent hover:bg-white/10", "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all card-hover"])}" data-v-806156de><img${ssrRenderAttr("src", team.flagUrl)}${ssrRenderAttr("alt", teamName(team))} class="w-8 h-8 rounded-full object-cover flag-shadow" data-v-806156de><span class="text-xs font-medium truncate w-full text-center" data-v-806156de>${ssrInterpolate(teamName(team))}</span>`);
          if (team.isArabCountry) {
            _push2(`<span class="text-[10px] text-gold-500" data-v-806156de>${ssrInterpolate(unref(t)("country.arabCountry"))}</span>`);
          } else {
            _push2(`<!---->`);
          }
          _push2(`</button>`);
        });
        _push2(`<!--]--></div><div class="flex gap-2 mt-4" data-v-806156de>`);
        if (__props.isChange) {
          _push2(`<button class="flex-1 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors" data-v-806156de>${ssrInterpolate(unref(t)("country.cancel"))}</button>`);
        } else {
          _push2(`<!---->`);
        }
        _push2(`<button${ssrIncludeBooleanAttr(!unref(selected)) ? " disabled" : ""} class="${ssrRenderClass([unref(selected) ? "bg-gradient-to-r from-worldcup-500 to-worldcup-600 text-white hover:shadow-lg hover:shadow-worldcup-500/25" : "bg-white/5 text-[#a2a1e0] cursor-not-allowed", "flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"])}" data-v-806156de>${ssrInterpolate(__props.isChange ? unref(t)("country.change") : unref(t)("country.select"))}</button></div></div></div>`);
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/FavoriteCountrySelector.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-806156de"]]);

export { __nuxt_component_1 as _ };
//# sourceMappingURL=FavoriteCountrySelector-RxJwilIG.mjs.map
