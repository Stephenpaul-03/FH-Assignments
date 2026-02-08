// src/errors/errorInfo.ts

import { ERROR_CODES, ErrorCode } from "./errorCodes";

type ErrorInfo = {
  message: string;
  http: number;
};

const INTERNAL = 500;
const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const CONFLICT = 409;

export const ERROR_INFO: Record<ErrorCode, ErrorInfo> = {
  // ADDONS
  ADDON_ALREADY_EXISTS: {
    message: 'The addon already exists in the database',
    http: CONFLICT
  },
  ADDON_CREATE_FAILED: {
    message: 'Failed to create the addon due to a server error',
    http: INTERNAL
  },
  ADDON_DELETE_FAILED: {
    message: 'Failed to delete the addon',
    http: INTERNAL
  },
  ADDON_FETCH_FAILED: {
    message: 'Failed to fetch addons',
    http: INTERNAL
  },
  ADDON_INVALID_DATA: {
    message: 'The provided addon data is invalid',
    http: BAD_REQUEST
  },
  ADDON_INVALID_NAME: {
    message: 'The provided addon name is invalid',
    http: BAD_REQUEST
  },
  ADDON_INVALID_RENAME_DATA: {
    message: 'The addon rename payload is invalid',
    http: BAD_REQUEST
  },
  ADDON_NAME_CONFLICT: {
    message: 'Another addon with the new name already exists',
    http: CONFLICT
  },
  ADDON_NOT_FOUND: {
    message: 'The addon was not found in the database',
    http: NOT_FOUND
  },
  ADDON_RENAME_FAILED: {
    message: 'Failed to rename the addon',
    http: INTERNAL
  },
  ADDON_ROUTE_CRASH: {
    message: 'Internal error in the addon route',
    http: INTERNAL
  },

  // CATEGORIES
  CATEGORY_ALREADY_EXISTS: {
    message: 'The category already exists',
    http: CONFLICT
  },
  CATEGORY_CASCADE_DELETE_FAILED: {
    message: 'Cascade delete failed for this category',
    http: INTERNAL
  },
  CATEGORY_CREATE_FAILED: {
    message: 'Failed to create the category',
    http: INTERNAL
  },
  CATEGORY_DELETE_FAILED: {
    message: 'Failed to delete the category',
    http: INTERNAL
  },
  CATEGORY_FETCH_FAILED: {
    message: 'Failed to fetch categories',
    http: INTERNAL
  },
  CATEGORY_INVALID_DATA: {
    message: 'The provided category data is invalid',
    http: BAD_REQUEST
  },
  CATEGORY_INVALID_NAME: {
    message: 'Invalid category name provided',
    http: BAD_REQUEST
  },
  CATEGORY_INVALID_QUERY: {
    message: 'Invalid query parameters for category operation',
    http: BAD_REQUEST
  },
  CATEGORY_INVALID_RENAME_DATA: {
    message: 'Invalid category rename payload',
    http: BAD_REQUEST
  },
  CATEGORY_MOVE_TARGET_NOT_FOUND: {
    message: 'The target category for move does not exist',
    http: NOT_FOUND
  },
  CATEGORY_MOVE_TARGET_REQUIRED: {
    message: 'A target category is required for the move action',
    http: BAD_REQUEST
  },
  CATEGORY_NAME_CONFLICT: {
    message: 'Another category with the same name already exists',
    http: CONFLICT
  },
  CATEGORY_NOT_FOUND: {
    message: 'The category could not be found',
    http: NOT_FOUND
  },
  CATEGORY_RENAME_FAILED: {
    message: 'Failed to rename the category',
    http: INTERNAL
  },
  CATEGORY_ROUTE_CRASH: {
    message: 'Internal error in the category route',
    http: INTERNAL
  },

  // INGREDIENTS
  INGREDIENT_ALREADY_EXISTS: {
    message: 'The ingredient already exists',
    http: CONFLICT
  },
  INGREDIENT_CREATE_FAILED: {
    message: 'Failed to create the ingredient',
    http: INTERNAL
  },
  INGREDIENT_DELETE_FAILED: {
    message: 'Failed to delete the ingredient',
    http: INTERNAL
  },
  INGREDIENT_FETCH_FAILED: {
    message: 'Failed to fetch ingredients',
    http: INTERNAL
  },
  INGREDIENT_INVALID_DATA: {
    message: 'Invalid ingredient data provided',
    http: BAD_REQUEST
  },
  INGREDIENT_INVALID_NAME: {
    message: 'Invalid ingredient name provided',
    http: BAD_REQUEST
  },
  INGREDIENT_INVALID_RENAME_DATA: {
    message: 'Invalid ingredient rename payload',
    http: BAD_REQUEST
  },
  INGREDIENT_NAME_CONFLICT: {
    message: 'Another ingredient with the same name already exists',
    http: CONFLICT
  },
  INGREDIENT_NOT_FOUND: {
    message: 'The ingredient was not found',
    http: NOT_FOUND
  },
  INGREDIENT_RENAME_FAILED: {
    message: 'Failed to rename the ingredient',
    http: INTERNAL
  },
  INGREDIENT_ROUTE_CRASH: {
    message: 'Internal error in the ingredient route',
    http: INTERNAL
  },

  // ITEMS
  ITEM_CATEGORY_NOT_FOUND: {
    message: 'The specified category does not exist',
    http: NOT_FOUND
  },
  ITEM_CATEGORY_UPDATE_FAILED: {
    message: 'Failed to update the items category',
    http: INTERNAL
  },
  ITEM_CREATE_FAILED: {
    message: 'Failed to create the item',
    http: INTERNAL
  },
  ITEM_DELETE_FAILED: {
    message: 'Failed to delete the item',
    http: INTERNAL
  },
  ITEM_FETCH_ALL_FAILED: {
    message: 'Failed to fetch all items',
    http: INTERNAL
  },
  ITEM_FETCH_BY_CATEGORY_FAILED: {
    message: 'Failed to fetch items for the given category',
    http: INTERNAL
  },
  ITEM_FETCH_BY_ID_FAILED: {
    message: 'Failed to fetch the item by ID',
    http: INTERNAL
  },
  ITEM_FETCH_BY_SUBCATEGORY_FAILED: {
    message: 'Failed to fetch items for the given subcategory',
    http: INTERNAL
  },
  ITEM_INVALID_CATEGORY_PARAM: {
    message: 'Invalid category name provided',
    http: BAD_REQUEST
  },
  ITEM_INVALID_CATEGORY_UPDATE_DATA: {
    message: 'Invalid category update payload',
    http: BAD_REQUEST
  },
  ITEM_INVALID_DATA: {
    message: 'Invalid item data provided',
    http: BAD_REQUEST
  },
  ITEM_INVALID_ID: {
    message: 'Invalid item ID format',
    http: BAD_REQUEST
  },
  ITEM_INVALID_SUBCATEGORY_PARAM: {
    message: 'Invalid subcategory parameters',
    http: BAD_REQUEST
  },
  ITEM_INVALID_SUBCATEGORY_UPDATE_DATA: {
    message: 'Invalid subcategory update payload',
    http: BAD_REQUEST
  },
  ITEM_INVALID_UPDATE_DATA: {
    message: 'Invalid item update payload',
    http: BAD_REQUEST
  },
  ITEM_NOT_FOUND: {
    message: 'The requested item was not found',
    http: NOT_FOUND
  },
  ITEM_ROUTE_CRASH: {
    message: 'Internal error in the item route',
    http: INTERNAL
  },
  ITEM_SUBCATEGORY_NOT_FOUND: {
    message: 'The specified subcategory does not exist',
    http: NOT_FOUND
  },
  ITEM_SUBCATEGORY_UPDATE_FAILED: {
    message: 'Failed to update the items subcategory',
    http: INTERNAL
  },
  ITEM_UPDATE_FAILED: {
    message: 'Failed to update the item',
    http: INTERNAL
  },

  // SUBCATEGORIES
  SUBCATEGORY_ACTION_REQUIRED: {
    message: 'This subcategory contains items and requires an action',
    http: BAD_REQUEST
  },
  SUBCATEGORY_ALREADY_EXISTS: {
    message: 'The subcategory already exists under this category',
    http: CONFLICT
  },
  SUBCATEGORY_CASCADE_DELETE_FAILED: {
    message: 'Cascade delete failed for this subcategory',
    http: INTERNAL
  },
  SUBCATEGORY_CREATE_FAILED: {
    message: 'Failed to create the subcategory',
    http: INTERNAL
  },
  SUBCATEGORY_DELETE_FAILED: {
    message: 'Failed to delete the subcategory',
    http: INTERNAL
  },
  SUBCATEGORY_FETCH_FAILED: {
    message: 'Failed to fetch subcategories',
    http: INTERNAL
  },
  SUBCATEGORY_INVALID_ACTION: {
    message: 'Invalid action type for this subcategory operation',
    http: BAD_REQUEST
  },
  SUBCATEGORY_INVALID_DATA: {
    message: 'Invalid subcategory data provided',
    http: BAD_REQUEST
  },
  SUBCATEGORY_INVALID_PARAMS: {
    message: 'Invalid category or subcategory name provided',
    http: BAD_REQUEST
  },
  SUBCATEGORY_INVALID_QUERY: {
    message: 'Invalid query parameters for subcategory delete',
    http: BAD_REQUEST
  },
  SUBCATEGORY_INVALID_RENAME_DATA: {
    message: 'Invalid subcategory rename payload',
    http: BAD_REQUEST
  },
  SUBCATEGORY_MOVE_TARGET_NOT_FOUND: {
    message: 'The target subcategory does not exist',
    http: NOT_FOUND
  },
  SUBCATEGORY_MOVE_TARGET_REQUIRED: {
    message: 'A target subcategory is required for the move action',
    http: BAD_REQUEST
  },
  SUBCATEGORY_NAME_CONFLICT: {
    message: 'Another subcategory with the same name already exists',
    http: CONFLICT
  },
  SUBCATEGORY_NOT_FOUND: {
    message: 'The subcategory was not found',
    http: NOT_FOUND
  },
  SUBCATEGORY_RENAME_FAILED: {
    message: 'Failed to rename the subcategory',
    http: INTERNAL
  },
  SUBCATEGORY_ROUTE_CRASH: {
    message: 'Internal error in the subcategory route',
    http: INTERNAL
  },

  //PlaceHolder
  UNKNOWN_ERROR: {
  message: "An unknown error occurred",
  http: 500
},
};
