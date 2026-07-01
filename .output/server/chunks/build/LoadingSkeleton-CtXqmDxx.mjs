import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LoadingSkeleton",
  __ssrInlineRender: true,
  props: {
    count: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><!--[-->`);
      ssrRenderList(__props.count, (i) => {
        _push(`<div class="glass rounded-2xl p-4 animate-pulse"><div class="flex items-center justify-between"><div class="h-3 bg-white/10 rounded w-20"></div><div class="h-3 bg-white/10 rounded w-16"></div></div><div class="flex items-center justify-between mt-3"><div class="flex flex-col items-center gap-2"><div class="w-12 h-12 bg-white/10 rounded-full"></div><div class="h-3 bg-white/10 rounded w-16"></div></div><div class="flex flex-col items-center gap-2"><div class="h-4 bg-white/10 rounded w-12"></div><div class="h-3 bg-white/10 rounded w-24"></div></div><div class="flex flex-col items-center gap-2"><div class="w-12 h-12 bg-white/10 rounded-full"></div><div class="h-3 bg-white/10 rounded w-16"></div></div></div></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LoadingSkeleton.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=LoadingSkeleton-CtXqmDxx.mjs.map
