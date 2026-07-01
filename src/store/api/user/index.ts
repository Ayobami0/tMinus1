import { userApi } from "./userApi";

export const {
  useGetMeQuery,
  useUpdateMeMutation,
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useUpdatePinMutation,
  useRegisterDeviceMutation,
  useDeleteDeviceMutation,
  useGetDeviceQuery,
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
