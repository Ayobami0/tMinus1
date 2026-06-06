import {
  MeResponse,
  UserUpdateRequest,
  SettingsResponse,
  UserSettings,
  UpdatePinRequest,
  DeviceRegisterRequest,
  DeviceTokenResponse,
  AssetListResponse,
  WatchlistSymbolsResponse,
  NotificationsResponse,
  NotificationResponse,
  ApiResponse,
} from "@common/types";
import { api } from "../api";

export const userApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    updateMe: builder.mutation<MeResponse, UserUpdateRequest>({
      query: (data) => ({
        url: "/me",
        method: "PATCH",
        body: data,
      }),
    }),
    getMe: builder.query<MeResponse, void>({
      query: () => ({
        url: "/me",
      }),
    }),
    getSettings: builder.query<SettingsResponse, void>({
      query: () => ({
        url: "/me/settings",
      }),
    }),
    updateSettings: builder.mutation<SettingsResponse, Partial<UserSettings>>({
      query: (data) => ({
        url: "/me/settings",
        method: "PATCH",
        body: data,
      }),
    }),
    updatePin: builder.mutation<ApiResponse<{ updated: boolean }>, UpdatePinRequest>({
      query: (data) => ({
        url: "/me/pin",
        method: "PATCH",
        body: data,
      }),
    }),
    registerDevice: builder.mutation<DeviceTokenResponse, DeviceRegisterRequest>({
      query: (data) => ({
        url: "/me/devices",
        method: "POST",
        body: data,
      }),
    }),
    getWatchlist: builder.query<AssetListResponse, void>({
      query: () => ({
        url: "/me/watchlist",
      }),
    }),
    addToWatchlist: builder.mutation<WatchlistSymbolsResponse, string>({
      query: (symbol) => ({
        url: `/me/watchlist/${symbol}`,
        method: "POST",
      }),
    }),
    removeFromWatchlist: builder.mutation<WatchlistSymbolsResponse, string>({
      query: (symbol) => ({
        url: `/me/watchlist/${symbol}`,
        method: "DELETE",
      }),
    }),
    getNotifications: builder.query<NotificationsResponse, void>({
      query: () => ({
        url: "/me/notifications",
      }),
    }),
    markNotificationAsRead: builder.mutation<NotificationResponse, string>({
      query: (notificationId) => ({
        url: `/me/notifications/${notificationId}/read`,
        method: "PATCH",
      }),
    }),
    markAllNotificationsAsRead: builder.mutation<ApiResponse<{ updated: boolean }>, void>({
      query: () => ({
        url: "/me/notifications/read-all",
        method: "PATCH",
      }),
    }),
  }),
});
