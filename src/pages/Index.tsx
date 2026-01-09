import { useState, useEffect } from 'react';
import { EmailSidebar } from '@/components/EmailSidebar';
import { EmailList } from '@/components/EmailList';
import { EmailViewer } from '@/components/EmailViewer';
import { ComposeEmail } from '@/components/ComposeEmail';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Search, Menu, Settings, HelpCircle, Grid3x3 } from 'lucide-react';
import { useEmails } from '@/hooks/useEmails';
import { createEmail } from '@/lib/api';
import { cn } from '@/lib/utils';

const Index = () => {
  const [activeFolder, setActiveFolder] = useState('inbox');
  const [composeOpen, setComposeOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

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
        const response = await fetch('https://haix.ai/api/emails_k7m2n9p4');
        const existingEmails = await response.json();
        if (existingEmails && existingEmails.length > 0) return;

        // Create sample emails with more realistic content
        const sampleEmails = [
          {
            from_name: 'Google Workspace',
            from_email: 'workspace-noreply@google.com',
            to_email: 'me@gmail.com',
            subject: 'Welcome to Gmail - Get started with your new inbox',
            body: `Hi there,

Welcome to Gmail! We're thrilled to have you. Gmail is designed to make your email experience simple, efficient, and secure.

Here are some tips to help you get started:

**Organize with ease**
• Star important messages to find them later
• Use labels to categorize your emails
• Archive emails to clean up your inbox without deleting

**Stay on top of things**
• Enable desktop notifications for new emails
• Use keyboard shortcuts to work faster
• Set up filters to automatically organize incoming mail

**Keep your account secure**
• Enable 2-Step Verification for extra protection
• Review your security settings regularly
• Be cautious of phishing attempts

**Mobile access**
Download the Gmail app on your phone to stay connected on the go.

If you have any questions, visit our Help Center or check out our video tutorials.

Happy emailing!

The Gmail Team`,
            preview: 'Welcome to Gmail! Here are some tips to help you get started with organizing, securing, and using your new inbox...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: false,
            is_important: true,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          },
          {
            from_name: 'Sarah Chen',
            from_email: 'sarah.chen@techcorp.com',
            to_email: 'me@gmail.com',
            subject: 'Re: Project status update - Q1 deliverables',
            body: `Hi,

Thanks for sending over the Q1 report. I've reviewed the deliverables and everything looks great! The team has made excellent progress.

Can we hop on a quick call tomorrow at 2pm to discuss the demo preparation?

Best,
Sarah`,
            preview: 'Thanks for sending over the Q1 report. I\'ve reviewed the deliverables and everything looks great...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: true,
            is_important: false,
            has_attachment: true,
            received_at: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
          },
          {
            from_name: 'Netflix',
            from_email: 'info@mailer.netflix.com',
            to_email: 'me@gmail.com',
            subject: 'Your monthly membership receipt - Premium Plan',
            body: `Hello,

Thank you for being a Netflix member! This email confirms your monthly subscription payment.

Plan: Premium (4K + HDR)
Monthly fee: $19.99
Next billing date: ${new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toLocaleDateString()}

Questions? Visit our Help Center.

The Netflix Team`,
            preview: 'Thank you for being a Netflix member! This email confirms your monthly subscription payment of $19.99...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: false,
            is_important: false,
            has_attachment: true,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
          },
          {
            from_name: 'LinkedIn Notifications',
            from_email: 'notifications-noreply@linkedin.com',
            to_email: 'me@gmail.com',
            subject: 'You have 8 new connection requests waiting',
            body: `Hi there,

You have 8 professionals who want to connect with you on LinkedIn.

Michael Rodriguez - Senior Product Manager at Amazon
Sarah Thompson - UX Design Lead at Apple
David Kim - Data Scientist at Meta
Emily Watson - Software Engineering Manager at Google

View all connection requests on LinkedIn.

Best,
The LinkedIn Team`,
            preview: 'You have 8 professionals who want to connect with you on LinkedIn. Growing your network opens up opportunities...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: true,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
          },
          {
            from_name: 'Amazon Delivery',
            from_email: 'shipment-tracking@amazon.com',
            to_email: 'me@gmail.com',
            subject: '✓ Delivered: Your package has arrived',
            body: `Hello,

Good news! Your Amazon package has been delivered.

Order #: 112-8674523-9284756
Delivered to: Front porch
Delivered at: ${new Date().toLocaleString()}

Items:
1. Sony WH-1000XM5 Wireless Headphones - $399.99
2. Anker PowerCore Portable Charger - $45.99

Thanks for shopping with us!
Amazon Customer Service`,
            preview: 'Good news! Your package has been delivered to your front porch. Track your package and view delivery photo...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: false,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
          },
          {
            from_name: 'GitHub Security',
            from_email: 'noreply@github.com',
            to_email: 'me@gmail.com',
            subject: '🔒 [GitHub] Security Alert: New login from unrecognized device',
            body: `Hi there,

We detected a new sign-in to your GitHub account from a device we don't recognize.

Device: Chrome 120 on Windows 11
Location: San Francisco, California
Time: ${new Date(Date.now() - 1000 * 60 * 60 * 24).toLocaleString()}

If this wasn't you, please secure your account immediately.

Stay secure,
GitHub Security Team`,
            preview: 'We detected a new sign-in to your GitHub account from a device we don\'t recognize. If this wasn\'t you, take action now...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: true,
            is_important: true,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
          },
          {
            from_name: 'Spotify',
            from_email: 'no-reply@spotify.com',
            to_email: 'me@gmail.com',
            subject: '🎵 Your Discover Weekly is here - 30 songs picked for you',
            body: `Hey music lover,

Your personalized Discover Weekly playlist is ready! We've curated 30 fresh tracks based on your listening habits.

Featured artists: Parcels, Jungle, Khruangbin, Roosevelt, Tame Impala

Happy listening!
The Spotify Team`,
            preview: 'Your personalized Discover Weekly playlist is ready with 30 fresh tracks based on your listening habits...',
            folder: 'inbox' as const,
            is_read: true,
            is_starred: false,
            is_important: false,
            has_attachment: false,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
          },
          {
            from_name: 'Airbnb',
            from_email: 'automated@airbnb.com',
            to_email: 'me@gmail.com',
            subject: '✓ Booking Confirmed: Stunning Beach House in Malibu',
            body: `Great choice!

Your reservation has been confirmed.

Property: Luxury Beach House with Ocean Views
Host: Maria Rodriguez (Superhost)
Check-in: ${new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toLocaleDateString()}
Check-out: ${new Date(Date.now() + 1000 * 60 * 60 * 24 * 37).toLocaleDateString()}
Guests: 4 adults
Total: $3,000.00

Get ready for an amazing stay!
The Airbnb Team`,
            preview: 'Your reservation has been confirmed! Get ready to enjoy this stunning beach house in Malibu with ocean views...',
            folder: 'inbox' as const,
            is_read: false,
            is_starred: true,
            is_important: false,
            has_attachment: true,
            received_at: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
          },
        ];

        for (const email of sampleEmails) {
          await createEmail(email);
        }
        
        // Refresh after seeding
        setTimeout(() => refresh(), 500);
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
    <div className="h-screen flex flex-col bg-[#f6f8fc] overflow-hidden">
      {/* Gmail Header */}
      <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3 px-4 py-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-gray-100 rounded-full"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="h-6 w-6">
                <path fill="#EA4335" d="M5,3 L19,3 C20.1,3 21,3.9 21,5 L21,19 C21,20.1 20.1,21 19,21 L5,21 C3.9,21 3,20.1 3,19 L3,5 C3,3.9 3.9,3 5,3 Z"/>
                <path fill="#FBBC04" d="M12,11.5 L3,6 L3,5 C3,3.9 3.9,3 5,3 L19,3 C20.1,3 21,3.9 21,5 L21,6 Z"/>
                <path fill="#34A853" d="M3,19 L3,11.5 L12,17 L21,11.5 L21,19 C21,20.1 20.1,21 19,21 L5,21 C3.9,21 3,20.1 3,19 Z"/>
                <path fill="#C5221F" d="M21,6 L12,11.5 L3,6 L12,11.5 Z"/>
              </svg>
            </div>
            <span className="text-xl font-normal text-[#5f6368] hidden sm:block">Gmail</span>
          </div>

          <div className="flex-1 max-w-3xl mx-4">
            <div className={cn(
              "relative transition-all duration-200",
              searchFocused && "shadow-md"
            )}>
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              <Input
                type="text"
                placeholder="Search mail"
                className={cn(
                  "pl-12 pr-4 h-12 bg-[#eaf1fb] border-0 rounded-full focus-visible:ring-0 focus-visible:bg-white transition-all",
                  searchFocused && "bg-white shadow-lg"
                )}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="hover:bg-gray-100 rounded-full">
              <HelpCircle className="h-5 w-5 text-gray-600" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100 rounded-full">
              <Settings className="h-5 w-5 text-gray-600" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-gray-100 rounded-full">
              <Grid3x3 className="h-5 w-5 text-gray-600" />
            </Button>
            <Avatar className="h-8 w-8 ml-2 cursor-pointer">
              <AvatarFallback className="bg-blue-600 text-white text-sm font-medium">
                ME
              </AvatarFallback>
            </Avatar>
          </div>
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

        {/* Email Viewer - Desktop */}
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

        {/* Email Viewer - Mobile */}
        {selectedEmail && (
          <div className="lg:hidden absolute inset-0 z-40 bg-white">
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