import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrInterpolate, ssrRenderSlot } from 'vue/server-renderer';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  __ssrInlineRender: true,
  props: {
    title: {},
    description: {},
    icon: {},
    inline: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["empty-state", { "empty-inline": __props.inline }]
      }, _attrs))} data-v-3f92aa91><div class="${ssrRenderClass([{ "icon-sm": __props.inline }, "empty-icon"])}" data-v-3f92aa91>`);
      if (__props.icon === "calendar") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "search") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "star") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "clock") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "table") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "team") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" data-v-3f92aa91></path></svg>`);
      } else if (__props.icon === "bracket") {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" data-v-3f92aa91></path></svg>`);
      } else {
        _push(`<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-3f92aa91><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" data-v-3f92aa91></path></svg>`);
      }
      _push(`</div><h3 class="empty-title" data-v-3f92aa91>${ssrInterpolate(__props.title)}</h3>`);
      if (__props.description) {
        _push(`<p class="empty-desc" data-v-3f92aa91>${ssrInterpolate(__props.description)}</p>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/EmptyState.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_2 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3f92aa91"]]);

export { __nuxt_component_2 as _ };
//# sourceMappingURL=EmptyState-CZIvJbYS.mjs.map
