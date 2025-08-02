// Utility functions for managing the loading screen

export const resetLoadingScreen = () => {
  localStorage.removeItem('hasSeenLoading');
  window.location.reload();
};

export const skipLoadingScreen = () => {
  localStorage.setItem('hasSeenLoading', 'true');
  window.location.reload();
};

export const hasSeenLoadingScreen = () => {
  return localStorage.getItem('hasSeenLoading') === 'true';
}; 