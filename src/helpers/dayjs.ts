import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
import isToday from "dayjs/plugin/isToday";
import quarterOfYear from "dayjs/plugin/quarterOfYear";
import relativeTime from "dayjs/plugin/relativeTime";
import utcPlugin from "dayjs/plugin/utc";
import weekday from "dayjs/plugin/weekday";

/*
 * dayjs with the plugins the library relies on. Import dayjs from here, not from "dayjs":
 * the package is `sideEffects: false`, so plugins registered in a module whose exports are unused
 * would be dropped by tree-shaking.
 */
dayjs.extend(utcPlugin);
dayjs.extend(weekday);
dayjs.extend(relativeTime);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
dayjs.extend(quarterOfYear);
dayjs.extend(isToday);
dayjs.extend(customParseFormat);

export { dayjs };
