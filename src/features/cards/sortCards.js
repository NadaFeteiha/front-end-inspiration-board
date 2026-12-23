export const SORT_OPTIONS = [
  { value: 'id', label: 'Oldest first' },
  { value: 'alpha', label: 'A–Z' },
  { value: 'likes', label: 'Most +1s' },
];

const byId = (a, b) => a.cardId - b.cardId;

const comparators = {
  id: byId,
  alpha: (a, b) =>
    a.message.localeCompare(b.message, undefined, { sensitivity: 'base' }) || byId(a, b),
  likes: (a, b) => b.likesCount - a.likesCount || byId(a, b),
};

export const sortCards = (cards, sortBy) => [...cards].sort(comparators[sortBy] ?? byId);
