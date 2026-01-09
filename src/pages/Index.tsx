import { useState, useEffect } from 'react';
import { EmailSidebar } from '@/components/EmailSidebar';
import { EmailList } from '@/components/EmailList';
import { EmailViewer } from '@/components/EmailViewer';
import { ComposeEmail } from '@/components/ComposeEmail';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Menu, Settings } from 'lucide-react';
import { useEmails } from '@/hooks/useEmails';
import { createEmail } from '@/lib/api';

const Index = () => {
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [composeOpen, setComposeOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    emails,
    loading,
    selectedEmail,
    selectEmail,
    toggleStar,
    deleteEmail,
    refresh,
    clearSelection,
  } = useEmails(activeFolder);

  // Seed initial data
  useEffect(() => {
    const seedData = async () => {
      try {
        // Check if emails already exist
        if (emails.length > 0) return;

        // Create sample emails
        const sampleEmails = [
          {
            from_name: 'Google Team',
            from_email: 'no-reply@google.com',
            to_email: 'me@gmail.com',
            subject: 'Welcome to Gmail',
            body: 'Thank you for choosing Gmail! We\'re excited to have you on board. Gmail is designed to make your email experience simple, efficient, and secure.\n\nHere are some tips to get started:\n\n1. Use the search bar to quickly find any email\n2. Star important messages to easily find them later\n3. Organize your inbox with labels\n4. Enable two-factor authentication for added security\n\nIf you have any questions, visit our Help Center.\n\nBest regards,\nThe Gmail Team',
            preview: 'Thank you for choosing Gmail! We\'re excited to have you on board...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: false,
            is_important: true,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          },
          {
            from_name: 'Netflix',
            from_email: 'info@netflix.com',
            to_email: 'me@gmail.com',
            subject: 'Your monthly subscription receipt',
            body: 'Hi there,\n\nThank you for being a Netflix member. Here\'s your receipt for this month\'s subscription.\n\nSubscription: Premium Plan\nAmount: $19.99\nBilling Date: ' + new Date().toLocaleDateString() + '\n\nYou can view your billing details and manage your subscription at any time in your Account settings.\n\nEnjoy streaming!\n\nThe Netflix Team',
            preview: 'Thank you for being a Netflix member. Here\'s your receipt...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: false,
            is_important: false,
            has_attachment: true,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          },
          {
            from_name: 'LinkedIn',
            from_email: 'notifications@linkedin.com',
            to_email: 'me@gmail.com',
            subject: 'You have 5 new connection requests',
            body: 'Hi,\n\nYou have 5 new people who want to connect with you on LinkedIn. Expand your professional network by accepting these requests.\n\nConnection requests from:\n- Sarah Chen (Software Engineer at Google)\n- Michael Rodriguez (Product Manager at Amazon)\n- Emily Watson (UX Designer at Apple)\n- David Kim (Data Scientist at Meta)\n- Lisa Anderson (Marketing Director at Microsoft)\n\nView all connection requests on LinkedIn.\n\nBest,\nThe LinkedIn Team',
            preview: 'You have 5 new people who want to connect with you on LinkedIn...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: true,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
          },
          {
            from_name: 'Amazon',
            from_email: 'shipment-tracking@amazon.com',
            to_email: 'me@gmail.com',
            subject: 'Your package has been delivered',
            body: 'Hello,\n\nGood news! Your package has been delivered.\n\nOrder #: 123-4567890-1234567\nDelivered to: Front porch\nDelivery time: ' + new Date().toLocaleTimeString() + '\n\nItems in this shipment:\n- Wireless Bluetooth Headphones - Black\n- USB-C Charging Cable (3-pack)\n\nWe hope you enjoy your purchase. If you have any issues, please contact us within 30 days.\n\nThank you for shopping with Amazon!\n\nAmazon Customer Service',
            preview: 'Good news! Your package has been delivered...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: false,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          },
          {
            from_name: 'GitHub',
            from_email: 'noreply@github.com',
            to_email: 'me@gmail.com',
            subject: '[GitHub] Security alert: New login from unknown device',
            body: 'Hi,\n\nWe detected a new sign-in to your GitHub account from a device we don\'t recognize.\n\nDevice: Chrome on Windows\nLocation: San Francisco, CA, USA\nTime: ' + new Date().toLocaleString() + '\n\nIf this was you, you can safely ignore this email. If you don\'t recognize this activity, please secure your account immediately:\n\n1. Change your password\n2. Review your security settings\n3. Enable two-factor authentication\n\nStay secure,\nGitHub Security Team',
            preview: 'We detected a new sign-in to your GitHub account from a device...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: true,
            is_important: true,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
          },
          {
            from_name: 'Spotify',
            from_email: 'no-reply@spotify.com',
            to_email: 'me@gmail.com',
            subject: 'Your Discover Weekly is ready',
            body: 'Hey music lover,\n\nYour personalized Discover Weekly playlist is ready with 30 fresh tracks we think you\'ll love.\n\nThis week\'s mix includes:\n- Indie rock gems\n- Electronic beats\n- Chill acoustic vibes\n\nBased on your recent listening, we\'ve curated songs from artists similar to your favorites. Don\'t forget to save the tracks you love!\n\nHappy listening!\n\nSpotify',
            preview: 'Your personalized Discover Weekly playlist is ready with 30 fresh tracks...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: false,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
          },
          {
            from_name: 'Airbnb',
            from_email: 'automated@airbnb.com',
            to_email: 'me@gmail.com',
            subject: 'Booking confirmation: Beach House in Malibu',
            body: 'Great choice!\n\nYour reservation has been confirmed.\n\nProperty: Stunning Beach House with Ocean Views\nLocation: Malibu, California\nCheck-in: ' + new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toLocaleDateString() + '\nCheck-out: ' + new Date(Date.now() + 1000 * 60 * 60 * 24 * 37).toLocaleDateString() + '\nGuests: 4 adults\nTotal: $2,450.00\n\nYour host Maria will send you check-in instructions 48 hours before arrival. You can message her anytime through the Airbnb app.\n\nWe can\'t wait for your trip!\n\nThe Airbnb Team',
            preview: 'Your reservation has been confirmed for Beach House in Malibu...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: true,
            is_important: false,
            has_attachment: true,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
          },
          {
            from_name: 'Medium',
            from_email: 'noreply@medium.com',
            to_email: 'me@gmail.com',
            subject: 'Top stories for you this week',
            body: 'Hi there,\n\nHere are the top stories recommended for you based on your interests:\n\n1. "The Future of AI: What 2024 Holds" by Tech Insights\n   12 min read · AI, Technology\n\n2. "Building Scalable Applications with React" by Dev Weekly\n   8 min read · Programming, Web Development\n\n3. "The Psychology of Productivity" by Mindful Living\n   6 min read · Productivity, Self-Improvement\n\n4. "Climate Change: Actions You Can Take Today" by Green Future\n   10 min read · Environment, Sustainability\n\nRead more on Medium\n\nHappy reading!\nMedium',
            preview: 'Here are the top stories recommended for you based on your interests...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: false,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
          },
        ];

        for (const email of sampleEmails) {
          await createEmail(email);
        }
        
        // Refresh after seeding
        refresh();
      } catch (err) {
        console.error('Failed to seed data:', err);
      }
    };

    seedData();
  }, []);

  const unreadCount = emails.filter(e => !e.is_read).length;
  const filteredEmails = searchQuery
    ? emails.filter(e => 
        e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.from_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.body.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : emails;

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Header */}
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4 p-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden"
          >
            <Menu className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-red-500 via-yellow-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-normal text-gray-700 hidden sm:block">Gmail</span>
          </div>

          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search mail"
                className="pl-10 bg-gray-100 border-0 focus-visible:ring-1"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        {sidebarOpen && (
          <EmailSidebar
            activeFolder={activeFolder}
            onFolderChange={(folder) => {
              setActiveFolder(folder);
              clearSelection();
            }}
            onCompose={() => setComposeOpen(true)}
            unreadCount={unreadCount}
          />
        )}

        {/* Email List */}
        <EmailList
          emails={filteredEmails}
          selectedEmail={selectedEmail}
          onSelectEmail={selectEmail}
          onToggleStar={toggleStar}
          onDelete={deleteEmail}
          onRefresh={refresh}
          loading={loading}
        />

        {/* Email Viewer */}
        {selectedEmail && (
          <div className="hidden lg:block lg:w-[600px]">
            <EmailViewer
              email={selectedEmail}
              onToggleStar={toggleStar}
              onDelete={deleteEmail}
              onClose={clearSelection}
            />
          </div>
        )}

        {/* Mobile Email Viewer */}
        {selectedEmail && (
          <div className="lg:hidden absolute inset-0 z-40 bg-background">
            <EmailViewer
              email={selectedEmail}
              onToggleStar={toggleStar}
              onDelete={deleteEmail}
              onClose={clearSelection}
            />
          </div>
        )}
      </div>

      {/* Compose Dialog */}
      <ComposeEmail
        open={composeOpen}
        onOpenChange={setComposeOpen}
        onSent={refresh}
      />
    </div>
  );
};

export default Index;