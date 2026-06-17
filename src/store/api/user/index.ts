import { userApi } from "./userApi";

export const {
  useGetMeQuery,
  useUpdateMeMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useUpdatePinMutation,
  useRegisterDeviceMutation,
  useGetWatchlistQuery,
  useAddToWatchlistMutation,
  useRemoveFromWatchlistMutation,
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useGetPriceAlertsQuery,
  useCreatePriceAlertMutation,
  useDeletePriceAlertByIdMutation,
  useUpdatePriceAlertByIdMutation,
} = userApi;
