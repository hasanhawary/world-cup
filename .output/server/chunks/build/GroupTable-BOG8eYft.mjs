import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr } from 'vue/server-renderer';
import { u as useWorldCupStore, g as getTeamName } from './worldCupService-5rZ6xJN7.mjs';
import { useRouter } from 'vue-router';
import { a as useI18n } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "GroupTable",
  __ssrInlineRender: true,
  props: {
    standings: {},
    highlightTeam: {}
  },
  setup(__props) {
    const props = __props;
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    useRouter();
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function localizedTeamName(team) {
      return getTeamName(team, locale.value);
    }
    function isFavorite(code) {
      return store.favoriteCountry.code === code;
    }
    function getRowClasses(standing) {
      const classes = [];
      if (props.highlightTeam && standing.teamCode === props.highlightTeam) classes.push("bg-worldcup-500/10");
      if (isFavorite(standing.teamCode)) classes.push("bg-gold-500/5");
      return classes.join(" ");
    }
    function gdClass(gd) {
      if (gd > 0) return "text-green-400";
      if (gd < 0) return "text-red-400";
      return "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "glass rounded-2xl overflow-hidden" }, _attrs))}><div class="overflow-x-auto"><table class="w-full text-sm"><thead><tr class="border-b border-white/5"><th class="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.pos"))}</th><th class="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.team"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.played"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.won"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.drawn"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.lost"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.goalsFor"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.goalsAgainst"))}</th><th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.goalDiff"))}</th><th class="text-center px-3 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">${ssrInterpolate(unref(t)("standings.points"))}</th></tr></thead><tbody><!--[-->`);
      ssrRenderList(__props.standings, (standing, i) => {
        var _a;
        _push(`<tr class="${ssrRenderClass([getRowClasses(standing), "border-b border-white/5 transition-colors hover:bg-white/5 cursor-pointer"])}"><td class="px-4 py-3 font-bold text-xs">${ssrInterpolate(standing.position)}</td><td class="px-4 py-3"><div class="flex items-center gap-2"><img${ssrRenderAttr("src", (_a = getTeam(standing.teamCode)) == null ? void 0 : _a.flagUrl)}${ssrRenderAttr("alt", standing.teamCode)} class="w-5 h-5 rounded-full object-cover flag-shadow flex-shrink-0"><span class="font-medium text-sm whitespace-nowrap">${ssrInterpolate(localizedTeamName(getTeam(standing.teamCode)) || standing.teamCode)}</span>`);
        if (standing.qualified) {
          _push(`<span class="text-[10px] text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded-full font-medium">${ssrInterpolate(unref(t)("standings.qualifiedShort"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (isFavorite(standing.teamCode)) {
          _push(`<span class="w-2 h-2 rounded-full bg-gold-500"${ssrRenderAttr("title", unref(t)("nav.favorite"))}></span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></td><td class="text-center px-2 py-3 font-medium">${ssrInterpolate(standing.played)}</td><td class="text-center px-2 py-3 text-green-400 font-medium">${ssrInterpolate(standing.won)}</td><td class="text-center px-2 py-3 text-yellow-400 font-medium">${ssrInterpolate(standing.drawn)}</td><td class="text-center px-2 py-3 text-red-400 font-medium">${ssrInterpolate(standing.lost)}</td><td class="text-center px-2 py-3 font-medium">${ssrInterpolate(standing.goalsFor)}</td><td class="text-center px-2 py-3 font-medium">${ssrInterpolate(standing.goalsAgainst)}</td><td class="${ssrRenderClass([gdClass(standing.goalsDifference), "text-center px-2 py-3 font-medium"])}">${ssrInterpolate(standing.goalsDifference > 0 ? "+" : "")}${ssrInterpolate(standing.goalsDifference)}</td><td class="text-center px-3 py-3 font-black text-base">${ssrInterpolate(standing.points)}</td></tr>`);
      });
      _push(`<!--]--></tbody></table></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/GroupTable.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=GroupTable-BOG8eYft.mjs.map
