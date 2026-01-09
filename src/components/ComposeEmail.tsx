import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send, Paperclip, Trash2 } from 'lucide-react';
import { createEmail } from '@/lib/api';
import { showSuccess, showError } from '@/utils/toast';

interface ComposeEmailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSent?: () => void;
}

export function ComposeEmail({ open, onOpenChange, onSent }: ComposeEmailProps) {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!to || !subject) {
      showError('Please fill in recipient and subject');
      return;
    }

    try {
      setSending(true);
      await createEmail({
        from_name: 'Me',
        from_email: 'me@gmail.com',
        to_email: to,
        subject: subject,
        body: body,
        preview: body.substring(0, 100),
        folder: 'sent',
        is_read: true,
      });
      showSuccess('Email sent successfully');
      setTo('');
      setSubject('');
      setBody('');
      onOpenChange(false);
      onSent?.();
    } catch (err) {
      showError('Failed to send email');
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle>New Message</DialogTitle>
        </DialogHeader>
        
        <div className="px-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="to">To</Label>
            <Input
              id="to"
              type="email"
              placeholder="recipient@example.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Email subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="body">Message</Label>
            <Textarea
              id="body"
              placeholder="Write your message here..."
              className="min-h-[300px] resize-none"
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>
        </div>

        <div className="px-6 py-4 border-t flex items-center justify-between">
          <div className="flex gap-2">
            <Button onClick={handleSend} disabled={sending} className="bg-blue-600 hover:bg-blue-700">
              <Send className="mr-2 h-4 w-4" />
              {sending ? 'Sending...' : 'Send'}
            </Button>
            <Button variant="ghost" size="icon">
              <Paperclip className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}