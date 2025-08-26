import { http, createConfig } from 'wagmi';
import { base, baseSepolia } from 'viem/chains';

// In a real app, you would use a service like WalletConnect or Infura to get a project ID
// We pull from environment variables, with a fallback to public RPCs.
const baseRpcUrl = process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org';
const baseSepoliaRpcUrl = process.env.NEXT_PUBLIC_BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org';

export const config = createConfig({
  chains: [base, baseSepolia],
  transports: {
    [base.id]: http(baseRpcUrl),
    [baseSepolia.id]: http(baseSepoliaRpcUrl),
  },
  // Connectors can be added here, e.g. from `@wagmi/connectors`
  // for now, it will support browser wallets like MetaMask via EIP-6963
});
