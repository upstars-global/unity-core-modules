import { PromoType, STATUS_PROMO } from "../models/enums/tournaments";
import type { ITournament } from "../services/api/DTO/tournamentsDTO";
export declare function promoFilterAndSettings<T extends ITournament>(promoList?: Array<T>, type?: PromoType): T[] | [];
export declare function statusForTournament<T extends ITournament>(tour: T): STATUS_PROMO;
