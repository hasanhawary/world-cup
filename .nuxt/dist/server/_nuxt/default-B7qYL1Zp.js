import { _ as __nuxt_component_0 } from "./nuxt-link-DjmTYe35.js";
import { _ as __nuxt_component_1 } from "./FavoriteCountrySelector-RxJwilIG.js";
import { u as useFootballRefreshCoordinator, _ as __nuxt_component_2 } from "./useFootballRefreshCoordinator-DElVLGiK.js";
import { defineComponent, ref, unref, mergeProps, useSSRContext, computed, watch, withCtx, createVNode, toDisplayString, createTextVNode } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrRenderSlot } from "vue/server-renderer";
import { u as useWorldCupStore } from "./worldCupService-5rZ6xJN7.js";
import { b as useRoute, a as useI18n } from "../server.mjs";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { useRoute as useRoute$1 } from "vue-router";
import { u as useTimezone } from "./useTimezone-AbzGjom5.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "./useToast-CBgdzzy6.js";
import "./interval-B-eoyYIk.js";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "DebugPanel",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useWorldCupStore();
    const route = useRoute();
    const { state, getActiveRequestCount } = useFootballRefreshCoordinator();
    const coordinator = { state, getActiveRequestCount };
    const showDebug = false;
    const open = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      if (unref(showDebug)) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "debug-panel" }, _attrs))} data-v-9d0f3b88><button type="button" class="debug-toggle" data-v-9d0f3b88>⚙</button>`);
        if (unref(open)) {
          _push(`<div class="debug-content" data-v-9d0f3b88><h3 data-v-9d0f3b88>Dev Diagnostics</h3><table data-v-9d0f3b88><tr data-v-9d0f3b88><td data-v-9d0f3b88>Route</td><td data-v-9d0f3b88>${ssrInterpolate(unref(route).path)}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Poll active</td><td data-v-9d0f3b88>${ssrInterpolate(coordinator.state.pollTimers.size)} timers</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Active requests</td><td data-v-9d0f3b88>${ssrInterpolate(coordinator.getActiveRequestCount())}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Tab visible</td><td data-v-9d0f3b88>${ssrInterpolate(coordinator.state.tabVisible ? "✓" : "✗")}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Cooldown until</td><td data-v-9d0f3b88>${ssrInterpolate(coordinator.state.manualCooldownUntil ? new Date(coordinator.state.manualCooldownUntil).toISOString().slice(11, 19) : "none")}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>${ssrInterpolate(unref(store).dataState)}</td><td data-v-9d0f3b88>${ssrInterpolate(unref(store).lastUpdated?.slice(11, 19) || "never")}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Fixtures</td><td data-v-9d0f3b88>${ssrInterpolate(unref(store).allMatches.length)}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Teams</td><td data-v-9d0f3b88>${ssrInterpolate(unref(store).allTeams.length)}</td></tr><tr data-v-9d0f3b88><td data-v-9d0f3b88>Standings</td><td data-v-9d0f3b88>${ssrInterpolate(unref(store).allStandings.length)}</td></tr></table></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DebugPanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-9d0f3b88"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale, dir } = useI18n();
    const { setDayjsLocale } = useTimezone();
    const store = useWorldCupStore();
    const route = useRoute$1();
    const mobileMenuOpen = ref(false);
    const showFavSelector = ref(false);
    const dismissedOnboarding = ref(false);
    const navLinks = computed(() => [
      { to: "/", label: t("nav.home") },
      { to: "/matches", label: t("nav.matches") },
      { to: "/egypt-road", label: t("nav.egypt") },
      { to: "/groups", label: t("nav.groups") },
      { to: "/bracket", label: t("nav.bracket") },
      { to: "/map", label: t("nav.map") },
      { to: "/favorites", label: t("nav.favorites") }
    ]);
    const mobileNavLinks = computed(() => [
      { to: "/", label: t("nav.home"), icon: "⌂" },
      { to: "/matches", label: t("nav.matches"), icon: "◷" },
      { to: "/egypt-road", label: t("nav.egypt"), icon: "◆" },
      { to: "/groups", label: t("nav.groups"), icon: "≡" },
      { to: "/favorites", label: t("nav.favorites"), icon: "★" }
    ]);
    function isActive(to) {
      return route.path === to || route.path.startsWith(to + "/");
    }
    function handleFavoriteSelect(data) {
      store.setFavoriteCountry(data.code, data.name, data.flagUrl);
      showFavSelector.value = false;
    }
    function handleFavoriteChange(data) {
      store.setFavoriteCountry(data.code, data.name, data.flagUrl);
      showFavSelector.value = false;
    }
    watch(locale, (newLocale) => {
      setDayjsLocale(newLocale);
    });
    watch(dismissedOnboarding, (val) => {
      if (val) localStorage.setItem("wc_onboarding_dismissed", "true");
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_FavoriteCountrySelector = __nuxt_component_1;
      const _component_ToastNotification = __nuxt_component_2;
      const _component_DebugPanel = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: "min-h-screen text-[#f6f8ff]",
        dir: unref(dir),
        lang: unref(locale)
      }, _attrs))}><nav class="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5" aria-label="Primary navigation"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-16">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "flex items-center gap-3 group"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-worldcup-400 to-gold-500 flex items-center justify-center text-xs font-black text-[#06101f] group-hover:scale-105 transition-transform"${_scopeId}> 26 </div><span class="font-semibold text-lg hidden sm:block"${_scopeId}><span class="gradient-text"${_scopeId}>${ssrInterpolate(unref(t)("app.titleShort"))}</span></span>`);
          } else {
            return [
              createVNode("div", { class: "w-9 h-9 rounded-2xl bg-gradient-to-br from-worldcup-400 to-gold-500 flex items-center justify-center text-xs font-black text-[#06101f] group-hover:scale-105 transition-transform" }, " 26 "),
              createVNode("span", { class: "font-semibold text-lg hidden sm:block" }, [
                createVNode("span", { class: "gradient-text" }, toDisplayString(unref(t)("app.titleShort")), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="hidden md:flex items-center gap-1"><!--[-->`);
      ssrRenderList(unref(navLinks), (link) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: link.to,
          to: link.to,
          class: ["px-3 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/5", isActive(link.to) ? "text-worldcup-400 bg-white/5" : "text-[#a2a1e0]"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(link.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(link.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div><div class="flex items-center gap-2"><button type="button" class="min-h-10 px-3 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-[#a2a1e0]"${ssrRenderAttr("title", unref(locale) === "ar" ? unref(t)("language.switchToEn") : unref(t)("language.switchTo"))}>${ssrInterpolate(unref(locale) === "ar" ? unref(t)("language.en") : unref(t)("language.ar"))}</button>`);
      if (unref(store).favoriteCountry.code) {
        _push(`<button type="button" class="min-h-10 flex items-center gap-2 px-3 rounded-full glass-light text-sm hover:bg-white/10 transition-all"><img${ssrRenderAttr("src", unref(store).favoriteCountry.flagUrl)}${ssrRenderAttr("alt", unref(store).favoriteCountry.name)} class="w-5 h-5 rounded-full object-cover flag-shadow"><span class="hidden sm:inline text-[#a2a1e0]">${ssrInterpolate(unref(store).favoriteCountry.name)}</span></button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="button" class="md:hidden min-h-10 min-w-10 p-2 rounded-lg hover:bg-white/5 transition-colors"${ssrRenderAttr("aria-expanded", unref(mobileMenuOpen))}${ssrRenderAttr("aria-label", unref(t)("nav.menu"))}><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">`);
      if (!unref(mobileMenuOpen)) {
        _push(`<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>`);
      } else {
        _push(`<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>`);
      }
      _push(`</svg></button></div></div></div>`);
      if (unref(mobileMenuOpen)) {
        _push(`<div class="md:hidden border-t border-white/5"><div class="px-4 py-3 space-y-1"><!--[-->`);
        ssrRenderList(unref(navLinks), (link) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: link.to,
            to: link.to,
            onClick: ($event) => mobileMenuOpen.value = false,
            class: ["block px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5", isActive(link.to) ? "text-worldcup-400 bg-white/5" : "text-[#a2a1e0]"]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(link.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(link.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--><button type="button" class="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#a2a1e0] hover:bg-white/5 transition-colors">${ssrInterpolate(unref(locale) === "ar" ? unref(t)("language.en") : unref(t)("language.ar"))}</button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</nav><main class="pt-16 pb-24 md:pb-0 min-h-screen">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><nav class="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-white/10 px-2 py-2" aria-label="Mobile navigation"><div class="grid grid-cols-5 gap-1"><!--[-->`);
      ssrRenderList(unref(mobileNavLinks), (link) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: link.to,
          to: link.to,
          class: ["min-h-14 rounded-2xl flex flex-col items-center justify-center gap-1 text-[11px] font-bold", isActive(link.to) ? "text-worldcup-400 bg-white/5" : "text-[#a2a1e0]"]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span aria-hidden="true"${_scopeId}>${ssrInterpolate(link.icon)}</span><span${_scopeId}>${ssrInterpolate(link.label)}</span>`);
            } else {
              return [
                createVNode("span", { "aria-hidden": "true" }, toDisplayString(link.icon), 1),
                createVNode("span", null, toDisplayString(link.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></nav><footer class="border-t border-white/5 py-8 mt-16"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex flex-col md:flex-row items-center justify-between gap-4"><div class="text-sm text-[#a2a1e0]">${ssrInterpolate(unref(t)("app.footer"))}</div><div class="flex items-center gap-4 text-xs text-[#a2a1e0]"><span>${ssrInterpolate(unref(t)("app.footerData"))}</span><span>·</span><span>${ssrInterpolate(unref(t)("app.footerTz"))}</span></div></div></div></footer>`);
      if (!unref(store).favoriteCountry.code && !unref(showFavSelector) && !unref(dismissedOnboarding)) {
        _push(ssrRenderComponent(_component_FavoriteCountrySelector, {
          onClose: ($event) => dismissedOnboarding.value = true,
          onSelect: handleFavoriteSelect
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      if (unref(showFavSelector) && unref(store).favoriteCountry.code) {
        _push(ssrRenderComponent(_component_FavoriteCountrySelector, {
          "is-change": true,
          onClose: ($event) => showFavSelector.value = false,
          onSelect: handleFavoriteChange
        }, null, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_ToastNotification, null, null, _parent));
      _push(ssrRenderComponent(_component_DebugPanel, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=default-B7qYL1Zp.js.map
