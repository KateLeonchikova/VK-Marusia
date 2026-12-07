import i18n from "../i18n";

export function formatTime(min: number): string {
  return min >= 60
    ? i18n.t("common.runtimeHours", {
        hours: (min - (min % 60)) / 60,
        minutes: min % 60,
      })
    : i18n.t("common.runtimeMinutes", { minutes: min });
}
