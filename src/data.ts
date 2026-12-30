import verifiedData from "../data/verified-data.json";

var DATA = verifiedData;
var TOWN_KEYS = Object.keys(DATA.town_guides);
var TOWN_NAMES = TOWN_KEYS.map((key) => DATA.town_guides[key].name);
var TOWN_NAMES_TEXT = TOWN_NAMES.length > 1 ? TOWN_NAMES.slice(0, -1).join(", ") + ", and " + TOWN_NAMES[TOWN_NAMES.length - 1] : TOWN_NAMES.join("");
var TOWN_KEYS_TEXT = [...TOWN_KEYS, "all"].join(", ");
var SERVICE_AREA_HUB = "https://lethbridge.2percentrealty.ca/sell-your-home-southern-alberta.html";
var NEIGHBOURHOOD_AREA_KEYS = [
  "west_lethbridge",
  "south_lethbridge",
  "north_lethbridge",
  "all"
];
var FAQ_CATEGORIES = [
  "commission_and_fees",
  "full_service_and_myths",
  "selling_checklist",
  "timeline",
  "selling_costs",
  "pricing_and_evaluation",
  "selling_situations",
  "buying"
];
var AREA_KEYS = [
  "lethbridge_city",
  "census_division_2",
  "census_division_3",
  "all"
];
var PROPERTY_TYPE_KEYS = [
  "all",
  "detached",
  "semi_detached",
  "row",
  "apartment"
];
var PROPERTY_TYPE_DATA_KEY = {
  detached: "detached",
  semi_detached: "semi_detached",
  row: "row_townhouse",
  apartment: "apartment_condo"
};
