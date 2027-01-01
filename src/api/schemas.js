// Define transformation schemas for each model type
// Each schema maps frontend property names to API property names with defaults and optional transforms
export const schemas = {
  board: {
    boardId: { from: 'board_id', default: null },
    title: { from: 'title', default: 'Untitled Board' },
    owner: { from: 'owner', default: 'Unknown Owner' },
    cards: { from: 'cards', default: [] },
    imageUrl: { from: 'image_url', default: '' },
  },
  user: {
    userId: { from: 'user_id', default: null },
    name: { from: 'name', default: 'Unknown User' },
    email: { from: 'email', default: '' },
  },
  card: {
    cardId: { from: 'card_id', default: null },
    message: { from: 'message', default: '' },
    likesCount: { from: 'likes_count', default: 0 },
    likedByMe: { from: 'liked_by_me', default: false },
    boardId: { from: 'board_id', default: null },
    userId: { from: 'user_id', default: null },
    author: { from: 'author', default: null },
    canDelete: { from: 'can_delete', default: false },
  },
};

// Generic converter: transforms API data using schema definitions
export const convertFromAPI = (apiData, modelType = 'board') => {
  const schema = schemas[modelType];
  const result = {};

  for (const [key, config] of Object.entries(schema)) {
    const { from, default: defaultValue, transform } = config;
    let value = apiData[from] ?? defaultValue;
    result[key] = transform ? transform(value) : value;
  }

  return result;
};
