export const userReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_USER':
      // The new user must have a unique ID, here we use timestamp
      return [...state, { ...action.payload, id: Date.now() }];
    case 'REMOVE_USER':
      return state.filter(user => user.id !== action.payload.id);
    default:
      return state;
  }
};