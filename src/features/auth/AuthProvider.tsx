import { createContext, useContext, type ReactNode } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { authApi } from './api'
import type { LoginInput, SignUpInput, User } from './types'

const authKey = ['auth', 'me'] as const

type AuthContextValue = {
  user: User | null
  isChecking: boolean
  isAuthenticated: boolean
  login: (input: LoginInput) => ReturnType<typeof authApi.login>
  signUp: (input: SignUpInput) => ReturnType<typeof authApi.signUp>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient()
  const profile = useQuery({
    queryKey: authKey,
    queryFn: authApi.me,
    retry: false,
    staleTime: 60_000,
  })

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => queryClient.setQueryData(authKey, data),
  })
  const signUpMutation = useMutation({
    mutationFn: authApi.signUp,
    onSuccess: (data) => queryClient.setQueryData(authKey, data),
  })
  const logoutMutation = useMutation({
    mutationFn: authApi.logout,
    onSuccess: () => queryClient.setQueryData(authKey, undefined),
  })

  const value: AuthContextValue = {
    user: profile.data?.user ?? null,
    isChecking: profile.isLoading,
    isAuthenticated: Boolean(profile.data?.user),
    login: loginMutation.mutateAsync,
    signUp: signUpMutation.mutateAsync,
    logout: async () => {
      await logoutMutation.mutateAsync()
    },
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider.')
  return context
}
