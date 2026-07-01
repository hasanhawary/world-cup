import { _ as __nuxt_component_0 } from "./nuxt-link-DjmTYe35.js";
import { _ as _sfc_main$2 } from "./CountdownTimer-CQ69Bo5A.js";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext, resolveComponent, createVNode } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { u as useWorldCupStore, a as getStadiumField, g as getTeamName } from "./worldCupService-5rZ6xJN7.js";
import { D as DataFreshness } from "./DataFreshness-BayXYpQb.js";
import { M as MatchStatusBadge, u as useFavorites } from "./FavoriteButton-jfb_AUfV.js";
import { a as useI18n, u as useHead } from "../server.mjs";
import { u as useTimezone } from "./useTimezone-AbzGjom5.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { M as MatchTimeline, a as MatchRow } from "./MatchTimeline-B4-fwJQs.js";
import { u as useLiveMatches } from "./useLiveMatches-CeE89XGw.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
import "./interval-B-eoyYIk.js";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "LiveMatchHero",
  __ssrInlineRender: true,
  props: {
    match: {},
    title: {},
    subtitle: {}
  },
  setup(__props) {
    const props = __props;
    const store = useWorldCupStore();
    const { t, locale } = useI18n();
    const { formatUserTime } = useTimezone();
    const home = computed(() => props.match ? store.getTeamByCode(props.match.homeTeamCode) : void 0);
    const away = computed(() => props.match ? store.getTeamByCode(props.match.awayTeamCode) : void 0);
    const stadium = computed(() => props.match ? store.getStadiumById(props.match.stadiumId) : void 0);
    const venueLine = computed(() => stadium.value ? `${getStadiumField(stadium.value, "name", locale.value)}, ${getStadiumField(stadium.value, "city", locale.value)}` : t("match.venueUnavailable"));
    function teamName(team) {
      return getTeamName(team, locale.value) || t("match.tbd");
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_CountdownTimer = _sfc_main$2;
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "live-hero" }, _attrs))} data-v-19898bb1><div class="hero-copy" data-v-19898bb1>`);
      _push(ssrRenderComponent(DataFreshness, {
        state: unref(store).dataState,
        "last-updated": unref(store).lastUpdated,
        message: unref(store).dataMessage
      }, null, _parent));
      _push(`<h1 data-v-19898bb1>${ssrInterpolate(__props.title)}</h1><p data-v-19898bb1>${ssrInterpolate(__props.subtitle)}</p><div class="hero-actions" data-v-19898bb1>`);
      if (__props.match) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/matches/${__props.match.id}`,
          class: "primary-action"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("match.openCenter"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("match.openCenter")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/matches",
        class: "secondary-action"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.matches"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.matches")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (__props.match) {
        _push(`<div class="hero-match" data-v-19898bb1><div class="status-line" data-v-19898bb1>`);
        _push(ssrRenderComponent(MatchStatusBadge, {
          status: __props.match.status
        }, null, _parent));
        if (__props.match.status === "live") {
          _push(`<span data-v-19898bb1>${ssrInterpolate(unref(t)("match.minute", { minute: "LIVE" }))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="hero-teams" data-v-19898bb1><div data-v-19898bb1>`);
        if (unref(home)?.flagUrl) {
          _push(`<img${ssrRenderAttr("src", unref(home).flagUrl)}${ssrRenderAttr("alt", teamName(unref(home)))} data-v-19898bb1>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<strong data-v-19898bb1>${ssrInterpolate(teamName(unref(home)))}</strong></div><span data-v-19898bb1>${ssrInterpolate(__props.match.status === "live" || __props.match.status === "finished" ? `${__props.match.homeScore ?? 0} - ${__props.match.awayScore ?? 0}` : unref(formatUserTime)(__props.match.kickoffAtUtc))}</span><div data-v-19898bb1>`);
        if (unref(away)?.flagUrl) {
          _push(`<img${ssrRenderAttr("src", unref(away).flagUrl)}${ssrRenderAttr("alt", teamName(unref(away)))} data-v-19898bb1>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<strong data-v-19898bb1>${ssrInterpolate(teamName(unref(away)))}</strong></div></div><div class="venue-line" data-v-19898bb1>${ssrInterpolate(unref(venueLine))}</div>`);
        if (__props.match.status === "upcoming") {
          _push(ssrRenderComponent(_component_CountdownTimer, {
            "target-utc": __props.match.kickoffAtUtc,
            label: unref(t)("match.untilMatch")
          }, null, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/matches/LiveMatchHero.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const LiveMatchHero = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-19898bb1"]]);
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const { favorites } = useFavorites();
    useLiveMatches();
    const liveMatches = computed(() => store.liveMatches);
    const todayMatches = computed(() => store.todayMatches);
    const nextEgyptMatch = computed(() => store.nextEgyptMatch);
    const groups = computed(() => store.allGroups);
    const nextMajorMatch = computed(() => todayMatches.value[0] || store.upcomingMatches[0] || null);
    const heroMatch = computed(() => liveMatches.value[0] || nextEgyptMatch.value || nextMajorMatch.value);
    const heroTitle = computed(() => liveMatches.value.length ? t("home.heroLive") : nextEgyptMatch.value ? t("home.heroEgypt") : t("home.heroNext"));
    const heroSubtitle = computed(() => store.dataState === "no-data" || store.dataState === "api-unavailable" ? t("home.noDataSubtitle") : t("home.heroSubtitle"));
    const favoriteTeamCards = computed(() => {
      const codes = new Set([...favorites.value.teams || [], store.favoriteCountry.code].filter(Boolean));
      return [...codes].map((code) => store.getTeamByCode(code)).filter(Boolean);
    });
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function getStadium(id) {
      return store.getStadiumById(id);
    }
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    useHead({ title: () => `${t("nav.home")} - ${t("app.title")}` });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_RefreshButton = resolveComponent("RefreshButton");
      const _component_NuxtLink = __nuxt_component_0;
      const _component_CountdownTimer = _sfc_main$2;
      const _component_EmptyState = __nuxt_component_2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "page-shell" }, _attrs))} data-v-2dc87708><div class="page-toolbar" data-v-2dc87708>`);
      _push(ssrRenderComponent(_component_RefreshButton, {
        "resource-key": "bootstrap",
        fetcher: () => unref(store).loadAllData(true)
      }, null, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(LiveMatchHero, {
        match: unref(heroMatch),
        title: unref(heroTitle),
        subtitle: unref(heroSubtitle)
      }, null, _parent));
      if (unref(liveMatches).length) {
        _push(`<section class="section" data-v-2dc87708><div class="section-heading" data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("match.liveNow"))}</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/matches?status=live" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(unref(t)("actions.viewAll"))}`);
            } else {
              return [
                createTextVNode(toDisplayString(unref(t)("actions.viewAll")), 1)
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(liveMatches) }, null, _parent));
        _push(`</section>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<section class="section" data-v-2dc87708><div class="section-heading" data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("egypt.nextMatch"))}</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/egypt-road" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("egypt.viewAllEgypt"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("egypt.viewAllEgypt")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(nextEgyptMatch)) {
        _push(`<div class="spotlight-grid" data-v-2dc87708><div class="spotlight-match" data-v-2dc87708>`);
        _push(ssrRenderComponent(MatchRow, {
          match: unref(nextEgyptMatch),
          "home-team": getTeam(unref(nextEgyptMatch).homeTeamCode),
          "away-team": getTeam(unref(nextEgyptMatch).awayTeamCode),
          stadium: getStadium(unref(nextEgyptMatch).stadiumId)
        }, null, _parent));
        _push(`</div>`);
        _push(ssrRenderComponent(_component_CountdownTimer, {
          "target-utc": unref(nextEgyptMatch).kickoffAtUtc,
          label: unref(t)("egypt.untilNextMatch")
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("egypt.noVerifiedMatch"),
          description: unref(t)("dataState.no-data"),
          icon: "calendar"
        }, null, _parent));
      }
      _push(`</section><section class="section" data-v-2dc87708><div class="section-heading" data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("match.todayMatches"))}</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/matches?date=today" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("actions.viewAll"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("actions.viewAll")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(todayMatches).length) {
        _push(ssrRenderComponent(MatchTimeline, { matches: unref(todayMatches) }, null, _parent));
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("match.noMatchesToday"),
          description: unref(t)("match.exploreSchedule"),
          icon: "calendar"
        }, null, _parent));
      }
      _push(`</section><section class="section summary-grid" data-v-2dc87708><div class="panel" data-v-2dc87708><div class="section-heading compact" data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("home.favoriteTeams"))}</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/favorites" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("nav.favorites"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("nav.favorites")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(favoriteTeamCards).length) {
        _push(`<div class="favorite-list" data-v-2dc87708><!--[-->`);
        ssrRenderList(unref(favoriteTeamCards), (team) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: team.code,
            to: `/teams/${team.slug}`,
            class: "favorite-team"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<img${ssrRenderAttr("src", team.flagUrl)}${ssrRenderAttr("alt", teamName(team))} data-v-2dc87708${_scopeId}><span data-v-2dc87708${_scopeId}>${ssrInterpolate(teamName(team))}</span>`);
              } else {
                return [
                  createVNode("img", {
                    src: team.flagUrl,
                    alt: teamName(team)
                  }, null, 8, ["src", "alt"]),
                  createVNode("span", null, toDisplayString(teamName(team)), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("favorites.emptyTeams"),
          description: unref(t)("favorites.emptyTeamsDesc"),
          icon: "star"
        }, null, _parent));
      }
      _push(`</div><div class="panel" data-v-2dc87708><div class="section-heading compact" data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("home.quickGroups"))}</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/groups" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("actions.viewAll"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("actions.viewAll")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (unref(groups).length) {
        _push(`<div class="group-pills" data-v-2dc87708><!--[-->`);
        ssrRenderList(unref(groups).slice(0, 6), (group) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: group.id,
            to: `/groups?group=${group.id}`,
            class: "group-pill"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<strong data-v-2dc87708${_scopeId}>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(group.id)}</strong><span data-v-2dc87708${_scopeId}>${ssrInterpolate(group.teams.length)} ${ssrInterpolate(unref(t)("groups.teams"))}</span>`);
              } else {
                return [
                  createVNode("strong", null, toDisplayString(unref(t)("groups.group")) + " " + toDisplayString(group.id), 1),
                  createVNode("span", null, toDisplayString(group.teams.length) + " " + toDisplayString(unref(t)("groups.teams")), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          inline: "",
          title: unref(t)("groups.noVerifiedGroups"),
          description: unref(t)("qualification.unavailable"),
          icon: "table"
        }, null, _parent));
      }
      _push(`</div></section><section class="section map-cta" data-v-2dc87708><div data-v-2dc87708><h2 data-v-2dc87708>${ssrInterpolate(unref(t)("home.exploreByMap"))}</h2><p data-v-2dc87708>${ssrInterpolate(unref(t)("home.mapDescription"))}</p></div>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/map",
        class: "primary-action"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(t)("hero.interactiveMap"))}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(t)("hero.interactiveMap")), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</section></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2dc87708"]]);
export {
  index as default
};
//# sourceMappingURL=index-iYNkv61O.js.map
