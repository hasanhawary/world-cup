import { _ as _sfc_main$2 } from "./LoadingSkeleton-CtXqmDxx.js";
import { defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { a as getStadiumField, u as useWorldCupStore } from "./worldCupService-5rZ6xJN7.js";
import { a as useI18n, u as useHead } from "../server.mjs";
import { useRouter } from "vue-router";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "StadiumCard",
  __ssrInlineRender: true,
  props: {
    stadium: {}
  },
  emits: ["click"],
  setup(__props) {
    const props = __props;
    const { t, locale } = useI18n();
    function stadiumField(field) {
      return getStadiumField(props.stadium, field, locale.value);
    }
    function formatCapacity(cap) {
      return t("stadiums.capacityShort", { n: (cap / 1e3).toFixed(0) });
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "glass rounded-2xl overflow-hidden card-hover cursor-pointer group" }, _attrs))}><div class="h-32 bg-gradient-to-br from-worldcup-500/20 to-midnight-500/20 flex items-center justify-center relative overflow-hidden">`);
      if (__props.stadium.imageUrl) {
        _push(`<div class="absolute inset-0">`);
        if (__props.stadium.imageUrl) {
          _push(`<img${ssrRenderAttr("src", __props.stadium.imageUrl)}${ssrRenderAttr("alt", stadiumField("name"))} class="w-full h-full object-cover opacity-60">`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="relative z-10 text-center"><div class="text-3xl font-black text-white/20">${ssrInterpolate(stadiumField("name").charAt(0))}</div></div><div class="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0f0b1a] to-transparent"></div></div><div class="p-4"><h3 class="text-sm font-bold text-white group-hover:text-worldcup-400 transition-colors truncate">${ssrInterpolate(stadiumField("name"))}</h3><div class="text-xs text-[#a2a1e0] mt-1">${ssrInterpolate(stadiumField("city"))}, ${ssrInterpolate(stadiumField("country"))}</div><div class="flex items-center gap-3 mt-2 text-[10px] text-[#a2a1e0]"><span class="flex items-center gap-1"><svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> ${ssrInterpolate(formatCapacity(__props.stadium.capacity))}</span>`);
      if (__props.stadium.openedYear) {
        _push(`<span>${ssrInterpolate(unref(t)("stadiums.opened"))} ${ssrInterpolate(__props.stadium.openedYear)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StadiumCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "stadiums",
  __ssrInlineRender: true,
  setup(__props) {
    const { t } = useI18n();
    const store = useWorldCupStore();
    const router = useRouter();
    useHead({ title: () => `${t("stadiums.title")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LoadingSkeleton = _sfc_main$2;
      const _component_StadiumCard = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, _attrs))}><h1 class="text-2xl md:text-3xl font-black text-white mb-6">${ssrInterpolate(unref(t)("stadiums.title"))}</h1>`);
      if (unref(store).loading) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, { count: "6" }, null, _parent));
      } else if (unref(store).allStadiums.length === 0) {
        _push(`<div class="text-center py-12 text-[#a2a1e0]">${ssrInterpolate(unref(t)("stadiums.noData"))}</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"><!--[-->`);
        ssrRenderList(unref(store).allStadiums, (stadium) => {
          _push(ssrRenderComponent(_component_StadiumCard, {
            key: stadium.id,
            stadium,
            onClick: ($event) => unref(router).push(`/stadiums/${stadium.slug}`)
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/stadiums.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=stadiums-B29udKRU.js.map
