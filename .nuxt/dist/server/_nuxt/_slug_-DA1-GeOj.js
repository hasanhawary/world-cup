import { _ as _sfc_main$3 } from "./LoadingSkeleton-CtXqmDxx.js";
import { _ as __nuxt_component_2 } from "./EmptyState-CZIvJbYS.js";
import { defineComponent, mergeProps, useSSRContext, unref, ref, computed } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderStyle, ssrRenderSlot, ssrRenderAttr, ssrInterpolate, ssrRenderList, ssrRenderComponent } from "vue/server-renderer";
import { _ as _sfc_main$4 } from "./MatchCard-W14lsqmd.js";
import { a as useI18n, b as useRoute, u as useHead } from "../server.mjs";
import { u as useWorldCupStore, b as getOfficialWatchLinks, g as getTeamName, a as getStadiumField } from "./worldCupService-5rZ6xJN7.js";
import { u as useCalendar } from "./useCalendar-Ddoyq5rL.js";
import { u as useToast } from "./useToast-CBgdzzy6.js";
import { useRouter } from "vue-router";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./useTimezone-AbzGjom5.js";
import "dayjs";
import "dayjs/plugin/utc.js";
import "dayjs/plugin/timezone.js";
import "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ar.js";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/hookable/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/unctx/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/h3/dist/index.mjs";
import "pinia";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/defu/dist/defu.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/ufo/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/klona/dist/index.mjs";
import "/Users/hassanelhawary/Work/Elhawary/Projects/world-cup/node_modules/@unhead/vue/dist/index.mjs";
function useShare() {
  async function copyToClipboard(text) {
    {
      try {
        const textarea = (void 0).createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        (void 0).body.appendChild(textarea);
        textarea.select();
        (void 0).execCommand("copy");
        (void 0).body.removeChild(textarea);
        return true;
      } catch {
        return false;
      }
    }
    try {
      await (void 0).clipboard.writeText(text);
      return true;
    } catch {
      try {
        const textarea = (void 0).createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        (void 0).body.appendChild(textarea);
        textarea.select();
        (void 0).execCommand("copy");
        (void 0).body.removeChild(textarea);
        return true;
      } catch {
        return false;
      }
    }
  }
  async function nativeShare(data) {
    return false;
  }
  function getMatchShareUrl(matchId) {
    return `/matches/${matchId}`;
  }
  function getTeamShareUrl(slug) {
    return `/teams/${slug}`;
  }
  async function shareMatch(matchId, title, explicitUrl) {
    const url = explicitUrl || getMatchShareUrl(matchId);
    const shared = await nativeShare();
    if (!shared) {
      await copyToClipboard(url);
    }
  }
  return {
    copyToClipboard,
    nativeShare,
    getMatchShareUrl,
    getTeamShareUrl,
    shareMatch
  };
}
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "ActionCard",
  __ssrInlineRender: true,
  props: {
    title: {},
    description: {},
    iconBg: {},
    iconColor: {},
    iconPath: {},
    iconStyle: {}
  },
  emits: ["click"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "glass rounded-2xl p-5 card-hover cursor-pointer" }, _attrs))}><div class="flex items-center gap-3 mb-3"><div class="${ssrRenderClass([__props.iconBg, "w-10 h-10 rounded-full"])}" style="${ssrRenderStyle(__props.iconStyle)}">`);
      ssrRenderSlot(_ctx.$slots, "icon", {}, () => {
        _push(`<svg class="${ssrRenderClass([__props.iconColor, "w-5 h-5"])}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"${ssrRenderAttr("d", __props.iconPath)}></path></svg>`);
      }, _push, _parent);
      _push(`</div><div class="flex-1 min-w-0"><h3 class="text-sm font-semibold text-white truncate">${ssrInterpolate(__props.title)}</h3><p class="text-xs text-[#a2a1e0] truncate">${ssrInterpolate(__props.description)}</p></div><svg class="w-4 h-4 text-[#a2a1e0] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></div>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ActionCard.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "OfficialWatchLinks",
  __ssrInlineRender: true,
  props: {
    links: {}
  },
  setup(__props) {
    const { t } = useI18n();
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.links.length === 0) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "text-sm text-[#a2a1e0] italic py-4" }, _attrs))}>${ssrInterpolate(unref(t)("match.noWatchLink"))}</div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-2" }, _attrs))}><!--[-->`);
        ssrRenderList(__props.links, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)} target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group border border-white/5"><div class="w-8 h-8 rounded-lg bg-worldcup-500/20 flex items-center justify-center text-worldcup-400 group-hover:scale-110 transition-transform"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg></div><div class="flex-1 min-w-0"><div class="text-sm font-medium text-white group-hover:text-worldcup-400 transition-colors">${ssrInterpolate(link.platformName)}</div>`);
          if (link.countryCode !== "ALL") {
            _push(`<div class="text-[10px] text-[#a2a1e0]">${ssrInterpolate(link.countryCode)} ${ssrInterpolate(unref(t)("match.watchOnly"))}</div>`);
          } else {
            _push(`<div class="text-[10px] text-[#a2a1e0]">${ssrInterpolate(unref(t)("match.watchWorldwide"))}</div>`);
          }
          _push(`</div><svg class="w-4 h-4 text-[#a2a1e0] group-hover:text-worldcup-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg></a>`);
        });
        _push(`<!--]--></div>`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OfficialWatchLinks.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const { t, locale } = useI18n();
    const store = useWorldCupStore();
    const { addAllTeamMatchesToCalendar } = useCalendar();
    const { copyToClipboard, getTeamShareUrl } = useShare();
    const { success } = useToast();
    const router = useRouter();
    useRoute();
    const loading = ref(true);
    const team = ref(null);
    const teamMatches = computed(() => {
      if (!team.value) return [];
      return store.allMatches.filter((m) => m.homeTeamCode === team.value?.code || m.awayTeamCode === team.value?.code);
    });
    const sortedTeamMatches = computed(() => {
      return [...teamMatches.value].sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime());
    });
    const nextMatch = computed(() => {
      return sortedTeamMatches.value.find((m) => m.status !== "finished") || null;
    });
    const teamWatchLinks = computed(() => {
      const links = [];
      for (const m of teamMatches.value) {
        const matchLinks = getOfficialWatchLinks(m.id);
        links.push(...matchLinks);
      }
      return Array.from(new Map(links.map((l) => [l.id, l])).values());
    });
    function getTeam(code) {
      return store.getTeamByCode(code);
    }
    function getStadium(id) {
      return store.getStadiumById(id);
    }
    function teamName(t2) {
      return getTeamName(t2, locale.value);
    }
    function stadiumField(id, field) {
      return getStadiumField(getStadium(id), field, locale.value);
    }
    function scrollTo(id) {
      const el = (void 0).getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    function addAllToCalendar() {
      if (!team.value) return;
      const matchData = sortedTeamMatches.value.map((m) => ({
        homeTeam: teamName(getTeam(m.homeTeamCode)) || m.homeTeamCode,
        awayTeam: teamName(getTeam(m.awayTeamCode)) || m.awayTeamCode,
        kickoffAtUtc: m.kickoffAtUtc,
        stadium: stadiumField(m.stadiumId, "name"),
        city: stadiumField(m.stadiumId, "city"),
        stage: m.stage
      }));
      addAllTeamMatchesToCalendar(teamName(team.value), matchData);
      success(t("toast.calendarDownloaded"));
    }
    async function handleShare() {
      if (!team.value) return;
      const url = getTeamShareUrl(team.value.slug);
      await copyToClipboard(url);
      success(t("toast.linkCopied"));
    }
    useHead({
      title: computed(() => team.value ? `${teamName(team.value)} - ${t("app.title")}` : t("app.title"))
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LoadingSkeleton = _sfc_main$3;
      const _component_EmptyState = __nuxt_component_2;
      const _component_ActionCard = _sfc_main$2;
      const _component_MatchCard = _sfc_main$4;
      const _component_OfficialWatchLinks = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, _attrs))}>`);
      if (unref(loading)) {
        _push(ssrRenderComponent(_component_LoadingSkeleton, null, null, _parent));
      } else if (!unref(team)) {
        _push(`<div class="text-center py-12">`);
        _push(ssrRenderComponent(_component_EmptyState, {
          title: unref(t)("teams.notFound"),
          description: unref(t)("teams.notFoundDesc")
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!--[--><div class="glass rounded-2xl p-6 mb-6" style="${ssrRenderStyle({ borderLeft: `4px solid ${unref(team).color || "#0c8aff"}` })}"><div class="flex flex-col sm:flex-row items-center gap-4"><img${ssrRenderAttr("src", unref(team).flagUrl)}${ssrRenderAttr("alt", teamName(unref(team)))} class="w-20 h-20 rounded-full object-cover flag-shadow"><div class="text-center sm:text-left flex-1"><h1 class="text-2xl md:text-3xl font-black text-white">${ssrInterpolate(teamName(unref(team)))}</h1><div class="flex flex-wrap justify-center sm:justify-start gap-2 text-xs text-[#a2a1e0] mt-1"><span>${ssrInterpolate(unref(t)("groups.group"))} ${ssrInterpolate(unref(team).group)}</span><span>·</span><span>${ssrInterpolate(unref(team).continent)}</span>`);
        if (unref(team).fifaRanking) {
          _push(`<span>· ${ssrInterpolate(unref(t)("teams.fifaRanking"))}: #${ssrInterpolate(unref(team).fifaRanking)}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(team).isArabCountry) {
          _push(`<span>· ${ssrInterpolate(unref(t)("teams.arabCountry"))}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></div><div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">`);
        _push(ssrRenderComponent(_component_ActionCard, {
          title: unref(t)("teams.nextMatch"),
          description: unref(nextMatch) ? `${teamName(getTeam(unref(nextMatch).homeTeamCode))} vs ${teamName(getTeam(unref(nextMatch).awayTeamCode))}` : unref(t)("match.noUpcoming"),
          "icon-bg": "bg-worldcup-500/20",
          "icon-color": "text-worldcup-400",
          "icon-path": "M13 10V3L4 14h7v7l9-11h-7z",
          onClick: ($event) => scrollTo("matches")
        }, null, _parent));
        _push(ssrRenderComponent(_component_ActionCard, {
          title: unref(t)("teams.groupStandings"),
          description: `${unref(t)("groups.group")} ${unref(team).group}`,
          "icon-bg": "bg-gold-500/20",
          "icon-color": "text-gold-400",
          "icon-path": "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
          onClick: ($event) => unref(router).push("/groups")
        }, null, _parent));
        _push(ssrRenderComponent(_component_ActionCard, {
          title: unref(t)("teams.addToCalendar"),
          description: unref(t)("match.addToCalendar"),
          "icon-bg": "bg-green-500/20",
          "icon-color": "text-green-400",
          "icon-path": "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
          onClick: addAllToCalendar
        }, null, _parent));
        _push(ssrRenderComponent(_component_ActionCard, {
          title: unref(t)("teams.share"),
          description: unref(t)("match.share"),
          "icon-bg": "bg-purple-500/20",
          "icon-color": "text-purple-400",
          "icon-path": "M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z",
          onClick: handleShare
        }, null, _parent));
        _push(`</div><div id="matches" class="mb-8"><h2 class="text-lg font-bold text-white mb-4">${ssrInterpolate(teamName(unref(team)))} ${ssrInterpolate(unref(t)("nav.matches"))}</h2>`);
        if (unref(sortedTeamMatches).length === 0) {
          _push(`<div class="text-sm text-[#a2a1e0] text-center py-8">${ssrInterpolate(unref(t)("teams.noMatches"))}</div>`);
        } else {
          _push(`<div class="space-y-3"><!--[-->`);
          ssrRenderList(unref(sortedTeamMatches), (m) => {
            _push(ssrRenderComponent(_component_MatchCard, {
              key: m.id,
              match: m,
              "home-team": getTeam(m.homeTeamCode),
              "away-team": getTeam(m.awayTeamCode),
              stadium: getStadium(m.stadiumId)
            }, null, _parent));
          });
          _push(`<!--]--></div>`);
        }
        _push(`</div>`);
        if (unref(teamWatchLinks).length > 0) {
          _push(`<div class="mb-8"><h2 class="text-lg font-bold text-white mb-4">${ssrInterpolate(unref(t)("teams.watchOfficially", { team: teamName(unref(team)) }))}</h2>`);
          _push(ssrRenderComponent(_component_OfficialWatchLinks, { links: unref(teamWatchLinks) }, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--]-->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/teams/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=_slug_-DA1-GeOj.js.map
