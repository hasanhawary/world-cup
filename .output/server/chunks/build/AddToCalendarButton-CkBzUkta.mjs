import { defineComponent, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';
import { u as useCalendar } from './useCalendar-Ddoyq5rL.mjs';
import { u as useToast } from './useToast-CBgdzzy6.mjs';
import { a as useI18n } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AddToCalendarButton",
  __ssrInlineRender: true,
  props: {
    homeTeam: {},
    awayTeam: {},
    kickoffAtUtc: {},
    stadium: {},
    city: {},
    watchUrl: {},
    stage: {},
    label: {},
    variant: {},
    matches: {}
  },
  setup(__props) {
    const { t } = useI18n();
    useCalendar();
    useToast();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        class: ["flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all", __props.variant === "solid" ? "bg-worldcup-500 text-white hover:bg-worldcup-600 hover:shadow-lg hover:shadow-worldcup-500/20" : "bg-white/5 text-[#a2a1e0] hover:bg-white/10 border border-white/5"]
      }, _attrs))}><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg><span>${ssrInterpolate(__props.label || unref(t)("match.addToCalendar"))}</span></button>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AddToCalendarButton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=AddToCalendarButton-CkBzUkta.mjs.map
