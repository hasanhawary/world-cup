import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { a as useI18n } from './server.mjs';
import { u as useTimezone } from './useTimezone-AbzGjom5.mjs';
import { useRouter } from 'vue-router';
import { g as getTeamName, a as getStadiumField } from './worldCupService-5rZ6xJN7.mjs';

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "StageBadge",
  __ssrInlineRender: true,
  props: {
    stage: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const stageClasses = computed(() => {
      const map = {
        "group": "bg-blue-500/10 text-blue-400 border border-blue-500/20",
        "round_of_32": "bg-green-500/10 text-green-400 border border-green-500/20",
        "round_of_16": "bg-teal-500/10 text-teal-400 border border-teal-500/20",
        "quarter_final": "bg-purple-500/10 text-purple-400 border border-purple-500/20",
        "semi_final": "bg-pink-500/10 text-pink-400 border border-pink-500/20",
        "third_place": "bg-orange-500/10 text-orange-400 border border-orange-500/20",
        "final": "bg-gold-500/20 text-gold-400 border border-gold-500/30"
      };
      return map[props.stage] || "bg-white/5 text-[#a2a1e0]";
    });
    const label = computed(() => {
      const map = {
        "group": t("match.groupStage"),
        "round_of_32": t("match.round32"),
        "round_of_16": t("match.round16"),
        "quarter_final": t("match.quarterFinal"),
        "semi_final": t("match.semiFinal"),
        "third_place": t("match.thirdPlace"),
        "final": t("match.final")
      };
      return map[props.stage] || props.stage;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider", unref(stageClasses)]
      }, _attrs))}>${ssrInterpolate(unref(label))}</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StageBadge.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "StatusBadge",
  __ssrInlineRender: true,
  props: {
    status: {}
  },
  setup(__props) {
    const props = __props;
    const { t } = useI18n();
    const statusClasses = computed(() => {
      const map = {
        "upcoming": "bg-blue-500/10 text-blue-400 border border-blue-500/20",
        "live": "bg-red-500/15 text-red-400 border border-red-500/30",
        "finished": "bg-green-500/10 text-green-400 border border-green-500/20",
        "postponed": "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
        "cancelled": "bg-white/5 text-[#a2a1e0] border border-white/10",
        "suspended": "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
      };
      return map[props.status] || "bg-white/5 text-[#a2a1e0]";
    });
    const label = computed(() => {
      const map = {
        "upcoming": t("match.upcoming"),
        "live": t("match.live"),
        "finished": t("match.finished"),
        "postponed": t("match.postponed"),
        "cancelled": t("match.cancelled"),
        "suspended": t("match.suspended")
      };
      return map[props.status] || props.status;
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold", unref(statusClasses)]
      }, _attrs))}>`);
      if (__props.status === "live") {
        _push(`<span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(label))}</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StatusBadge.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "MatchCard",
  __ssrInlineRender: true,
  props: {
    match: {},
    homeTeam: {},
    awayTeam: {},
    stadium: {},
    showTimezone: {}
  },
  setup(__props) {
    const props = __props;
    const { t, locale } = useI18n();
    const { formatUserTime, formatEgyptTime, getUserTimezone } = useTimezone();
    useRouter();
    const userTime = computed(() => {
      if (props.showTimezone === "egypt") {
        return formatEgyptTime(props.match.kickoffAtUtc);
      }
      return formatUserTime(props.match.kickoffAtUtc);
    });
    const tzLabel = computed(() => {
      if (props.showTimezone === "egypt") return t("match.egyptTime");
      return getUserTimezone();
    });
    function teamName(team) {
      return getTeamName(team, locale.value);
    }
    function stadiumField(field) {
      return getStadiumField(props.stadium, field, locale.value);
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_StageBadge = _sfc_main$2;
      const _component_StatusBadge = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "glass rounded-2xl p-4 sm:p-6 match-card cursor-pointer" }, _attrs))}><div class="flex items-center justify-between mb-3">`);
      _push(ssrRenderComponent(_component_StageBadge, {
        stage: __props.match.stage
      }, null, _parent));
      _push(ssrRenderComponent(_component_StatusBadge, {
        status: __props.match.status
      }, null, _parent));
      _push(`</div><div class="flex items-center justify-between gap-3"><div class="flex flex-col items-center gap-1.5 flex-1 min-w-0"><img${ssrRenderAttr("src", (_a = __props.homeTeam) == null ? void 0 : _a.flagUrl)}${ssrRenderAttr("alt", teamName(__props.homeTeam))} class="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flag-shadow"><span class="text-xs sm:text-sm font-medium text-center truncate w-full">${ssrInterpolate(teamName(__props.homeTeam))}</span></div><div class="flex flex-col items-center gap-1 px-2">`);
      if (__props.match.status === "finished" && __props.match.homeScore !== null) {
        _push(`<div class="text-2xl sm:text-3xl font-black text-white">${ssrInterpolate(__props.match.homeScore)} - ${ssrInterpolate(__props.match.awayScore)}</div>`);
      } else {
        _push(`<div class="text-lg sm:text-xl font-bold text-gold-500">${ssrInterpolate(unref(t)("match.vs"))}</div>`);
      }
      _push(`<div class="text-[10px] sm:text-xs text-[#a2a1e0] text-center">`);
      if (__props.match.status !== "finished") {
        _push(`<div><div>${ssrInterpolate(unref(userTime))}</div><div class="text-[10px] opacity-60">${ssrInterpolate(unref(tzLabel))}</div></div>`);
      } else if (__props.stadium) {
        _push(`<div>${ssrInterpolate(stadiumField("name"))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="flex flex-col items-center gap-1.5 flex-1 min-w-0"><img${ssrRenderAttr("src", (_b = __props.awayTeam) == null ? void 0 : _b.flagUrl)}${ssrRenderAttr("alt", teamName(__props.awayTeam))} class="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flag-shadow"><span class="text-xs sm:text-sm font-medium text-center truncate w-full">${ssrInterpolate(teamName(__props.awayTeam))}</span></div></div><div class="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-xs text-[#a2a1e0]"><span>${ssrInterpolate(__props.match.group ? `${unref(t)("groups.group")} ${__props.match.group}` : __props.match.stageLabel || "")}</span>`);
      if (__props.stadium) {
        _push(`<span>${ssrInterpolate(stadiumField("city"))}, ${ssrInterpolate(stadiumField("country"))}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MatchCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=MatchCard-W14lsqmd.mjs.map
