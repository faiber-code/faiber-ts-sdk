import type { FitnessOrder as Order, FitnessCatalogItem as Item } from "./contracts.types.js";
/** Admin projection with the exact revision used for conditional edits. */
export type FitnessCatalogItem = Item & {enabled:boolean;revision:string};
export interface FitnessOffer {
 enabled:boolean;offer_id:string;amount_irr:number;original_amount_irr:number|null;
 duration_days:number;includes_coach:boolean;free_first_plan:boolean;
 test_plan_permission:string|null;public_test_plan:boolean;
}
export type FitnessOrder = Pick<Order,"id"|"user_id"|"status"|"amount_irr"|"created_at"|"starts_at"|"expires_at"|"duration_days"|"product"|"transaction_id">;
