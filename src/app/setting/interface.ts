import { type MongoAbility } from "@casl/ability";

export type Role = "ADMIN" | "STAFF" 

export type Actions = "create" | "read" | "update" | "delete" | "manage";

export type Subjects =
  | "all"
  | "user"
  | "manage"

export type AppAbility = MongoAbility<[Actions, Subjects]>;
