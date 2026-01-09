import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, Reply, Forward, Trash2, Archive, MoreVertical, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import type { Email } from '@/lib/api';

interface EmailViewerProps {
  email: Email;
  onToggleStar: (id: number, starred: boolean) => void;
  onDelete: (id: number) => void;
  onClose: () => void;
}

export function EmailViewer({ email, onToggleStar, onDelete, onClose }: EmailViewerProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex-1 flex flex-col bg-background border-l">
      {/* Header */}
      <div className="p-4 border-b flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onClose} className="md:hidden">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Archive className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onDelete(email.id)}>
          <Trash2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggleStar(email.id, !email.is_starred)}
        >
          <Star
            className={cn(
              'h-4 w-4',
              email.is_starred ? 'fill-yellow-400 text-yellow-400' : ''
            )}
          />
        </Button>
        <Button variant="ghost" size="sm" className="ml-auto">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6">
          {/* Subject */}
          <h1 className="text-2xl font-semibold mb-4">{email.subject}</h1>

          {/* Sender Info */}
          <div className="flex items-start gap-3 mb-6">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-blue-600 text-white">
                {getInitials(email.from_name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{email.from_name}</div>
                  <div className="text-sm text-muted-foreground">{email.from_email}</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  {format(new Date(email.received_at), 'MMM d, yyyy, h:mm a')}
                </div>
              </div>
              <div className="text-sm text-muted-foreground mt-1">to {email.to_email}</div>
            </div>
          </div>

          <Separator className="my-4" />

          {/* Email Body */}
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-sm leading-relaxed">{email.body}</div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-8">
            <Button variant="outline" size="sm">
              <Reply className="mr-2 h-4 w-4" />
              Reply
            </Button>
            <Button variant="outline" size="sm">
              <Forward className="mr-2 h-4 w-4" />
              Forward
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}