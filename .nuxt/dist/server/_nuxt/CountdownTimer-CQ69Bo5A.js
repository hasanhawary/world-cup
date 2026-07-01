import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { u as useTimezone } from "./useTimezone-AbzGjom5.js";
import { a as useI18n } from "../server.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CountdownTimer",
  __ssrInlineRender: true,
  props: {
    targetUtc: {},
    label: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const { getCountdownParts } = useTimezone();
    ref(null);
    const parts = ref(getCountdownParts(props.targetUtc));
    const loading = ref(false);
    const expired = computed(() => parts.value.expired);
    const units = computed(() => [
      { value: parts.value.days, label: t("match.days") },
      { value: parts.value.hours, label: t("match.hours") },
      { value: parts.value.minutes, label: t("match.minutes") },
      { value: parts.value.seconds, label: t("match.seconds") }
    ]);
    function pad(n) {
      return String(n).padStart(2, "0");
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["glass rounded-2xl p-6 text-center", { "animate-pulse": unref(loading) }]
      }, _attrs))}>`);
      if (unref(expired)) {
        _push(`<!--[--><div class="text-2xl font-bold text-gold-500">${ssrInterpolate(unref(t)("match.matchHere"))}</div><div class="text-sm text-[#a2a1e0] mt-1">${ssrInterpolate(unref(t)("match.matchStarting"))}</div><!--]-->`);
      } else {
        _push(`<!--[--><div class="text-xs text-[#a2a1e0] uppercase tracking-wider mb-2">${ssrInterpolate(__props.label || unref(t)("match.untilMatch"))}</div><div class="flex items-center justify-center gap-3 md:gap-5"><!--[-->`);
        ssrRenderList(unref(units), (unit) => {
          _push(`<div class="flex flex-col items-center"><div class="text-2xl md:text-4xl font-black tabular-nums text-white">${ssrInterpolate(pad(unit.value))}</div><div class="text-[10px] text-[#a2a1e0] uppercase tracking-wider mt-0.5">${ssrInterpolate(unit.label)}</div></div>`);
        });
        _push(`<!--]--></div><!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CountdownTimer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
//# sourceMappingURL=CountdownTimer-CQ69Bo5A.js.map
