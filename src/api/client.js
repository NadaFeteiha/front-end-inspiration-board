import axios from 'axios';

const VITE_APP_BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

// API client for backend requests
const APIClient = {
  baseURL: VITE_APP_BACKEND_URL,

  buildURL(path, slugs = {}) {
    let url = `${this.baseURL}${path}`;
    for (const [key, value] of Object.entries(slugs)) {
      url = url.replace(`:${key}`, value);
    }
    return url;
  },

  async get(path, slugs = {}) {
    try {
      const response = await axios.get(this.buildURL(path, slugs));
      return response.data;
    } catch (error) {
      console.error(`Error GET ${path}:`, error);
      return [];
    }
  },

  async post(path, data, slugs = {}) {
    try {
      const response = await axios.post(this.buildURL(path, slugs), data);
      return response.data;
    } catch (error) {
      console.error(`Error POST ${path}:`, error);
      return null;
    }
  },

  async put(path, data, slugs = {}) {
    try {
      const response = await axios.put(this.buildURL(path, slugs), data);
      return response.data;
    } catch (error) {
      console.error(`Error PUT ${path}:`, error);
      return null;
    }
  },

  async patch(path, data, slugs = {}) {
    try {
      const response = await axios.patch(this.buildURL(path, slugs), data);
      return response.data;
    } catch (error) {
      console.error(`Error PATCH ${path}:`, error);
      return null;
    }
  },

  async delete(path, slugs = {}) {
    try {
      const response = await axios.delete(this.buildURL(path, slugs));
      return response.data;
    } catch (error) {
      console.error(`Error DELETE ${path}:`, error);
      return null;
    }
  },
};

export default APIClient;
