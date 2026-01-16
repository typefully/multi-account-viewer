import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { TypefullyClient } from '../../api/client';
import { useStore } from '../../store/store';

interface WelcomeModalProps {
  open: boolean;
}

export function WelcomeModal({ open }: WelcomeModalProps) {
  const [token, setToken] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState('');
  const setStoreToken = useStore((state) => state.setToken);
  const setShowWelcome = useStore((state) => state.setShowWelcome);

  const handleConnect = async () => {
    if (!token.trim()) {
      setError('Please enter your API key');
      return;
    }

    setIsValidating(true);
    setError('');

    try {
      const client = new TypefullyClient(token.trim());
      const isValid = await client.validateToken();

      if (isValid) {
        setStoreToken(token.trim());
        setShowWelcome(false);
      } else {
        setError('Invalid API key. Please check and try again.');
      }
    } catch {
      setError('Failed to validate API key. Please try again.');
    } finally {
      setIsValidating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isValidating) {
      handleConnect();
    }
  };

  return (
    <Modal open={open} showClose={false} className="w-full max-w-md mx-4">
      <div className="p-8">
        {/* Logo */}
        <div className="flex items-center justify-center mb-6">
          <svg width="40" height="40" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="512" height="512" rx="100" className="fill-accent"/>
            <path d="M128 160H384M128 256H320M128 352H256" stroke="white" strokeWidth="40" strokeLinecap="round"/>
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-[22px] font-semibold text-center text-c1 dark:text-dark-c1 mb-2 leading-tight">
          Multi-Account Viewer
        </h1>

        {/* Description */}
        <p className="text-center text-[14px] text-c2 dark:text-dark-c2 mb-6 leading-relaxed">
          View all your scheduled posts across Typefully accounts in one calendar.
          Built with the Typefully API.
        </p>

        {/* Links */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href="https://typefully.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-accent font-medium hover:underline"
          >
            Typefully
            <ExternalLink size={14} />
          </a>
          <span className="text-c4 dark:text-dark-c4">·</span>
          <a
            href="https://typefully.com/docs/api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-accent font-medium hover:underline"
          >
            API Docs
            <ExternalLink size={14} />
          </a>
          <span className="text-c4 dark:text-dark-c4">·</span>
          <a
            href="https://github.com/typefully/multi-account-viewer"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] text-accent font-medium hover:underline"
          >
            GitHub
            <Github size={14} />
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-c7 dark:border-dark-c6 mb-6" />

        {/* Get started */}
        <div>
          <h2 className="text-[14px] font-medium text-c1 dark:text-dark-c1 mb-1">
            Get started
          </h2>
          <p className="text-[13px] text-c2 dark:text-dark-c2 mb-4">
            Enter your Typefully API key to connect your accounts.
          </p>

          <a
            href="https://typefully.com/?settings=api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] text-accent font-medium hover:underline mb-4"
          >
            Get your API key from Typefully Settings
            <ExternalLink size={14} />
          </a>

          <Input
            type="password"
            placeholder="typ_xxxxxxxxxxxxxxxx"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            onKeyDown={handleKeyDown}
            error={error}
            showPasswordToggle
            className="mb-4"
          />

          <Button
            onClick={handleConnect}
            disabled={isValidating}
            className="w-full"
            size="lg"
          >
            {isValidating ? 'Connecting...' : 'Connect'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
