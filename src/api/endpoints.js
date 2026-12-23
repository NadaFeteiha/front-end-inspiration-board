// API endpoint definitions. `:name` segments are filled in by APIClient.buildURL
export const endpoints = {
  boards: '/boards',
  boardCards: '/boards/:boardId/cards',
  card: '/cards/:cardId',
  cardLike: '/cards/:cardId/like',
};
