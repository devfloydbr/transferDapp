import { WalletVault } from '@transfer/wallet'
import {
  type PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'
import type { Address } from 'viem'

import { secretStore } from './secret-store'

const vault = new WalletVault(secretStore)

type Status = 'loading' | 'ready' | 'error'

interface WalletContextValue {
  status: Status
  address: Address | null
  createWallet(): Promise<void>
  importWallet(mnemonic: string): Promise<void>
  revealMnemonic(): Promise<string | null>
}

const WalletContext = createContext<WalletContextValue | null>(null)

export function WalletProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<Status>('loading')
  const [address, setAddress] = useState<Address | null>(null)

  useEffect(() => {
    vault.getAddress().then(
      (stored) => {
        setAddress(stored)
        setStatus('ready')
      },
      () => setStatus('error')
    )
  }, [])

  const value = useMemo<WalletContextValue>(
    () => ({
      status,
      address,
      createWallet: async () => setAddress((await vault.create()).address),
      importWallet: async (mnemonic) =>
        setAddress((await vault.import(mnemonic)).address),
      revealMnemonic: () => vault.revealMnemonic()
    }),
    [status, address]
  )

  return <WalletContext value={value}>{children}</WalletContext>
}

export function useWallet(): WalletContextValue {
  const value = useContext(WalletContext)
  if (!value) throw new Error('useWallet needs a WalletProvider')
  return value
}
