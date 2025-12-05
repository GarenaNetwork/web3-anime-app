import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useWallet } from '@/hooks/useWallet';
import { Wallet, Loader2, LogOut, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';

const connectorIcons: Record<string, string> = {
  'MetaMask': '🦊',
  'WalletConnect': '🔗',
  'Coinbase Wallet': '💰',
  'Injected': '💉',
};

const WalletButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const {
    isConnected,
    isConnecting,
    formattedAddress,
    balance,
    connectors,
    connect,
    disconnect,
  } = useWallet();

  const handleConnect = (index: number) => {
    connect(index);
    setIsOpen(false);
  };

  if (isConnected) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="wallet" className="gap-2">
            <Wallet className="w-4 h-4" />
            <span className="hidden sm:inline">{formattedAddress}</span>
            <span className="sm:hidden">Connected</span>
            <ChevronDown className="w-3 h-3 opacity-70" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <div className="px-3 py-2">
            <p className="text-xs text-muted-foreground">Balance</p>
            <p className="font-display font-semibold text-foreground">
              {balance ? `${(Number(balance.value) / 1e18).toFixed(4)} ${balance.symbol}` : '0 ETH'}
            </p>
          </div>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate('/profile')}>
            View Profile
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => navigate('/mint')}>
            Mint NFTs
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem 
            onClick={() => disconnect()}
            className="text-destructive focus:text-destructive"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Disconnect
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <>
      <Button 
        variant="wallet" 
        className="gap-2" 
        onClick={() => setIsOpen(true)}
        disabled={isConnecting}
      >
        {isConnecting ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Wallet className="w-4 h-4" />
        )}
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Connect Your Wallet</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            {connectors.map((connector, index) => (
              <button
                key={connector.uid}
                onClick={() => handleConnect(index)}
                className="w-full flex items-center gap-4 p-4 rounded-xl bg-card hover:bg-muted/50 border border-border/50 hover:border-secondary/50 transition-all duration-300"
              >
                <span className="text-2xl">
                  {connectorIcons[connector.name] || '🔌'}
                </span>
                <div className="text-left flex-1">
                  <p className="font-display font-semibold text-foreground">
                    {connector.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {connector.name === 'MetaMask' && 'Popular browser extension'}
                    {connector.name === 'WalletConnect' && 'Scan with mobile wallet'}
                    {connector.name === 'Coinbase Wallet' && 'Coinbase app or extension'}
                    {connector.name === 'Injected' && 'Browser wallet detected'}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground pb-2">
            By connecting, you agree to our Terms of Service
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WalletButton;
