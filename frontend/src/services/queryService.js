import apiClient from './api';

export const queryService = {
  /**
   * Submit a user query/message from the About page.
   * @param {{ name: string, email: string, message: string }} payload
   */
  submitQuery: async (payload) => {
    const response = await apiClient.post('/queries', payload);
    return response.data;
  },
};

export default queryService;
