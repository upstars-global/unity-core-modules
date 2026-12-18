/// <reference types="dayjs/plugin/customParseFormat" preserve="true" />
/// <reference types="dayjs/plugin/isSameOrAfter" preserve="true" />
/// <reference types="dayjs/plugin/isSameOrBefore" preserve="true" />
/// <reference types="dayjs/plugin/isToday" preserve="true" />
/// <reference types="dayjs/plugin/quarterOfYear" preserve="true" />
/// <reference types="dayjs/plugin/relativeTime" preserve="true" />
/// <reference types="dayjs/plugin/utc" preserve="true" />
/// <reference types="dayjs/plugin/weekday" preserve="true" />

import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat.js";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter.js";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore.js";
import isToday from "dayjs/plugin/isToday.js";
import quarterOfYear from "dayjs/plugin/quarterOfYear.js";
import relativeTime from "dayjs/plugin/relativeTime.js";
import utcPlugin from "dayjs/plugin/utc.js";
import weekday from "dayjs/plugin/weekday.js";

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
