// Keep the program prefix when building both Axios and standalone request URLs.
export const backendUrl = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');

if (import.meta.env.VITE_USE_BACKEND === 'true' && !backendUrl) {
  throw new Error('Set VITE_API_URL to the projects API URL including /api/programs');
}
