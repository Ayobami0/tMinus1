import { authApi } from "./authApi";

export const {
  useRegisterMutation,
  useLoginMutation,
  useRequestOtpMutation,
  useVerifyOtpMutation,
  useGetOtpQuery,
  useSetup2faMutation,
  useEnable2faMutation,
  useVerify2faMutation,
  useDisable2faMutation,
  useRegenerate2faCodesMutation,
  useSubmitKycMutation,
  useGetKycUploadUrlMutation,
} = authApi;
