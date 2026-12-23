import axios from 'axios';

const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

// API client for backend requests
const APIClient = {
  baseURL: VITE_APP_BACKEND_URL,

  buildURL(path, slugs = {}) {
    let url = `${this.baseURL}${path}`;
    for (const [key, value] of Object.entries(slugs)) {
      url = url.replace(`:${key}`, encodeURIComponent(value));
    }
    return url;
  },

  async get(path, slugs = {}, config = {}) {
    try {
      const response = await axios.get(this.buildURL(path, slugs), config);
      return response.data;
    } catch (error) {
      console.error(`Error GET ${path}:`, error);
      return [];
    }
  },

  async post(path, data, slugs = {}, config = {}) {
    try {
      const response = await axios.post(this.buildURL(path, slugs), data, config);
      return response.data;
    } catch (error) {
      console.error(`Error POST ${path}:`, error);
      return null;
    }
  },

  async put(path, data, slugs = {}, config = {}) {
    try {
      const response = await axios.put(this.buildURL(path, slugs), data, config);
      return response.data;
    } catch (error) {
      console.error(`Error PUT ${path}:`, error);
      return null;
    }
  },

  async patch(path, data, slugs = {}, config = {}) {
    try {
      const response = await axios.patch(this.buildURL(path, slugs), data, config);
      return response.data;
    } catch (error) {
      console.error(`Error PATCH ${path}:`, error);
      return null;
    }
  },

  // DELETE responses are usually empty (204), so report success as a boolean
  async delete(path, slugs = {}, config = {}) {
    try {
      await axios.delete(this.buildURL(path, slugs), config);
      return true;
    } catch (error) {
      console.error(`Error DELETE ${path}:`, error);
      return false;
    }
  },
};

// Request config that identifies the current user to the backend.
// Logged-out users (no email) send no header.
export const userConfig = (email) =>
  email ? { headers: { 'X-User-Email': email } } : {};

export default APIClient;
