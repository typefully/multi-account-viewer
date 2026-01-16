import { useState, useEffect, useRef } from 'react';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { AccountSelector } from './components/accounts/AccountSelector';
import { CalendarView } from './components/calendar/CalendarView';
import { ListView } from './components/timeline/ListView';
import { WelcomeModal } from './components/onboarding/WelcomeModal';
import { Modal } from './components/ui/Modal';
import { Button } from './components/ui/Button';
import { useSocialSets } from './hooks/useSocialSets';
import { useScheduledDrafts } from './hooks/useDrafts';
import { useTheme } from './hooks/useTheme';
import { useStore } from './store/store';
import { LogOut } from 'lucide-react';

function App() {
  const token = useStore((state) => state.token);
  const showWelcome = useStore((state) => state.showWelcome);
  const setShowWelcome = useStore((state) => state.setShowWelcome);
  const setToken = useStore((state) => state.setToken);
  const viewMode = useStore((state) => state.viewMode);
  const deselectAll = useStore((state) => state.deselectAll);
  const selectedAccountIds = useStore((state) => state.selectedAccountIds);
  const selectAll = useStore((state) => state.selectAll);

  const [showSettings, setShowSettings] = useState(false);
  const hasAutoSelected = useRef(false);

  // Initialize theme
  useTheme();

  // Fetch social sets
  const { data: accounts = [], isLoading: accountsLoading } = useSocialSets();

  // Fetch drafts
  const { data: drafts = [], isLoading: draftsLoading } = useScheduledDrafts(accounts);

  // Show welcome modal if no token
  useEffect(() => {
    if (!token) {
      setShowWelcome(true);
    }
  }, [token, setShowWelcome]);

  // Auto-select all accounts when first loaded
  useEffect(() => {
    if (accounts.length > 0 && selectedAccountIds.length === 0 && !hasAutoSelected.current) {
      hasAutoSelected.current = true;
      selectAll(accounts.map((a) => a.id));
    }
  }, [accounts, selectedAccountIds.length, selectAll]);

  const handleDisconnect = () => {
    setToken(null);
    deselectAll();
    hasAutoSelected.current = false;
    setShowSettings(false);
  };

  // If no token and welcome modal closed somehow, show it again
  if (!token && !showWelcome) {
    return <WelcomeModal open={true} />;
  }

  return (
    <div className="h-screen flex bg-surface dark:bg-surface-dark">
      {/* Welcome Modal */}
      <WelcomeModal open={showWelcome && !token} />

      {/* Settings Modal */}
      <Modal
        open={showSettings}
        onClose={() => setShowSettings(false)}
        className="w-full max-w-sm mx-4"
      >
        <div className="p-6">
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
            Settings
          </h2>

          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-surface-secondary dark:bg-surface-dark-tertiary">
              <p className="text-sm text-text-secondary dark:text-text-dark-secondary mb-3">
                Connected with Typefully API
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleDisconnect}
                className="w-full"
              >
                <LogOut size={16} />
                Disconnect
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Sidebar - full height */}
      <Sidebar className="hidden md:flex flex-col">
        <AccountSelector accounts={accounts} isLoading={accountsLoading} />
      </Sidebar>

      {/* Main area with header */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header onSettingsClick={() => setShowSettings(true)} />

        {/* Content area */}
        <main className="flex-1 overflow-auto">
          {viewMode === 'calendar' ? (
            <CalendarView
              drafts={drafts}
              isLoading={accountsLoading || draftsLoading}
            />
          ) : (
            <ListView
              drafts={drafts}
              isLoading={accountsLoading || draftsLoading}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
