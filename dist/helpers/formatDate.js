import { STATUS_PROMO } from "../models/enums/tournaments.js";
import "./dayjs.js";
import dayjs from "dayjs";
const CMS_DATE_FORMATS = ["DD/MM/YYYY HH:mm", "DD/MM/YYYY"];
function formatDate(date, format = "YYYY/MM/DD HH:mm") {
  return dayjs(date).format(format);
}
function formatDateL(date, format = "YYYY-MM-DD, HH:mm:ss") {
  return dayjs(date).format(format);
}
function formatDateUS(date, format = "YYYY/MM/DD hh:mm A") {
  return dayjs(date).format(format);
}
function dayMonthYear(date, format = "YYYY/MM/DD") {
  return dayjs(date).format(format);
}
function timeUTC(date, t) {
  const dateOfWeek = t(`CALENDAR.WEEK_DAYS.${[dayjs(date).utc().day()]}`);
  return `${dateOfWeek}, ${dayjs(date).utc().format("MMM, D, HH:mm")}`;
}
function timeFromNow(date) {
  return dayjs(date).fromNow();
}
function timeFromNowUTC(date, format = "DD/MM/YYYY HH:mm:ss") {
  const parsedDate = dayjs.utc(date, format, true);
  return parsedDate.isValid() ? parsedDate.fromNow() : void 0;
}
function parseCmsDate(date) {
  return typeof date === "string" ? dayjs(date, CMS_DATE_FORMATS, true).utc(true) : dayjs.utc(date ?? null);
}
function getEventStatus(startAt, endAt) {
  const formattedStart = dayjs(startAt, "DD/MM/YYYY");
  const formattedEnd = dayjs(endAt, "DD/MM/YYYY");
  if (!formattedStart.isValid() || !formattedEnd.isValid()) {
    return STATUS_PROMO.FUTURE;
  }
  const now = dayjs();
  if (now.isAfter(formattedEnd)) {
    return STATUS_PROMO.ARCHIVE;
  }
  if (now.isBefore(formattedStart)) {
    return STATUS_PROMO.FUTURE;
  }
  return STATUS_PROMO.ACTIVE;
}
export {
  dayMonthYear,
  formatDate,
  formatDateL,
  formatDateUS,
  getEventStatus,
  parseCmsDate,
  timeFromNow,
  timeFromNowUTC,
  timeUTC
};
//# sourceMappingURL=formatDate.js.map
