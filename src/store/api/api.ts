import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { RootState } from '../index';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://crypto-api-guwm.onrender.com/',
    prepareHeaders: (headers, { getState, endpoint }) => {
      const noAuthEndpoints = ['login', 'register', 'requestOtp', 'verifyOtp'];

      if (!noAuthEndpoints.includes(endpoint)) {
        const token = (getState() as RootState).session.token;
        console.log('Attaching token to request:', token);
        if (token) {
          headers.set('authorization', `Bearer ${token}`);
        }
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({}),
});
