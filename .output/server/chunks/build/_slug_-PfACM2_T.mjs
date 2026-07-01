import { _ as _sfc_main$1 } from './LoadingSkeleton-CtXqmDxx.mjs';
import { _ as __nuxt_component_2 } from './EmptyState-CZIvJbYS.mjs';
import { _ as __nuxt_component_0 } from './nuxt-link-DjmTYe35.mjs';
import { _ as _sfc_main$2 } from './MatchCard-W14lsqmd.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, openBlock, createBlock, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { u as useWorldCupStore, a as getStadiumField } from './worldCupService-5rZ6xJN7.mjs';
import { a as useI18n, b as useRoute, u as useHead } from './server.mjs';
import './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import './useTimezone-AbzGjom5.mjs';
import 'dayjs';
import 'dayjs/plugin/utc.js';
import 'dayjs/plugin/timezone.js';
import 'dayjs/plugin/relativeTime.js';
import 'vue-router';
import 'pinia';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    useRoute();
    const loading = ref(true);
    const stadium = ref(null);
    const stadiumMatches = computed(() => {
      if (!stadium.value) return [];
      return store.allMatches.filter((m) => {
        var _a;
        return m.stadiumId === ((_a = stadium.value) == null ? void 0 : _a.id);
      }).sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime());
    });
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function stadiumField(field) {
      var _a;
      return getStadiumField((_a = stadium.value) != null ? _a : void 0, field, locale.value);
    }
    useHead({
      title: computed(() => stadium.value ? `${stadiumField("name")} - ${t("app.title")}` : t("stadiums.title"))
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LoadingSkeleton = _sfc_main$1;
      const _component_EmptyState = __nuxt_component_2;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_MatchCard = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, _attrs))}>`);
      if (unref(loading)) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (!unref(stadium)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("stadiums.noData"),
          description: unref(t)("stadiums.noData")
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!--[-->`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/stadiums",
          class: "inline-flex items-center gap-1 text-sm text-[#a2a1e0] hover:text-white transition-colors mb-6"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"${_scopeId}></path></svg> ${ssrInterpolate(unref(t)("stadiums.allStadiums"))}`);
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "w-4 h-4",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 19l-7-7 7-7"
                  })
                ])),
                createTextVNode(" " + toDisplayString(unref(t)("stadiums.allStadiums")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="glass rounded-2xl overflow-hidden"><div class="h-48 bg-gradient-to-br from-worldcup-500/20 to-midnight-500/20 flex items-center justify-center"><div class="text-6xl font-black text-white/10">${ssrInterpolate(stadiumField("name").charAt(0))}</div></div><div class="p-6"><h1 class="text-2xl font-black text-white mb-2">${ssrInterpolate(stadiumField("name"))}</h1><div class="flex flex-wrap gap-4 text-sm text-[#a2a1e0] mb-4"><span>${ssrInterpolate(stadiumField("city"))}, ${ssrInterpolate(stadiumField("country"))}</span><span>\xB7</span><span>${ssrInterpolate(unref(t)("stadiums.capacity"))}: ${ssrInterpolate(unref(t)("stadiums.capacityShort", { n: (unref(stadium).capacity / 1e3).toFixed(0) }))}</span>`);
        if (unref(stadium).openedYear) {
          _push(`<span>\xB7 ${ssrInterpolate(unref(t)("stadiums.opened"))} ${ssrInterpolate(unref(stadium).openedYear)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(stadium).description) {
          _push(`<p class="text-sm text-[#a2a1e0]">${ssrInterpolate(stadiumField("description"))}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="mt-8"><h2 class="text-lg font-bold text-white mb-4">${ssrInterpolate(unref(t)("stadiums.matchesAt", { name: stadiumField("name") }))}</h2>`);
        if (unref(stadiumMatches).length === 0) {
          _push(`<div class="text-sm text-[#a2a1e0] text-center py-8">${ssrInterpolate(unref(t)("stadiums.noMatches"))}</div>`);
        } else {
          _push(`<div class="space-y-3"><!--[-->`);
          ssrRenderList(unref(stadiumMatches), (m) => {
            _push(ssrRenderComponent(_component_MatchCard, {
              key: m.id,
              match: m,
              "home-team": getTeam(m.homeTeamCode),
              "away-team": getTeam(m.awayTeamCode),
              stadium: unref(stadium)
            }, null, _parent));
          });
          _push(`<!--]--></div>`);
        }
        _push(`</div><!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/stadiums/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_slug_-PfACM2_T.mjs.map
