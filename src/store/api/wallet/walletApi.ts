import {
  WalletResponse,
  DepositAddressesResponse,
  DepositAddressResponse,
  TransactionListResponse,
  TransactionResponse,
  DepositSimulateRequest,
  DepositResponse,
  WithdrawalRequest,
  WithdrawalResponse,
} from "@common/types";
import { api } from "../api";

export const walletApi = api.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getWallet: builder.query<WalletResponse, void>({
      query: () => ({
        url: "/wallet",
      }),
    }),
    getDepositAddresses: builder.query<DepositAddressesResponse, void>({
      query: () => ({
        url: "/wallet/deposit-addresses",
      }),
    }),
    getDepositAddress: builder.query<DepositAddressResponse, string>({
      query: (symbol) => ({
        url: `/wallet/deposit-addresses/${symbol}`,
      }),
    }),
    getTransactions: builder.query<TransactionListResponse, { status?: string } | void>({
      query: (params) => ({
        url: "/wallet/transactions",
        params: params ? { status: params.status } : undefined,
      }),
    }),
    getTransactionDetail: builder.query<TransactionResponse, string>({
      query: (transactionId) => ({
        url: `/wallet/transactions/${transactionId}`,
      }),
    }),
    simulateDeposit: builder.mutation<DepositResponse, DepositSimulateRequest>({
      query: (data) => ({
        url: "/wallet/deposit/simulate",
        method: "POST",
        body: data,
      }),
    }),
    requestWithdrawal: builder.mutation<WithdrawalResponse, WithdrawalRequest>({
      query: (data) => ({
        url: "/wallet/withdrawals",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const {
  useGetWalletQuery,
  useGetDepositAddressesQuery,
  useGetDepositAddressQuery,
  useGetTransactionsQuery,
  useGetTransactionDetailQuery,
  useSimulateDepositMutation,
  useRequestWithdrawalMutation,
} = walletApi;
