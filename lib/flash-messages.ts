export const flashMessages = {
  "category-created": "Category added",
  "category-updated": "Category updated",
  "category-deleted": "Category deleted",
} as const;

export type FlashKey = keyof typeof flashMessages;
