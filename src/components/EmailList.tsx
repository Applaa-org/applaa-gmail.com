import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Star, Archive, Trash2, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import type { Email } from '@/lib/api';

interface EmailListProps {
  emails: Email[];
  selectedEmail: Email | null;
  onSelectEmail: (id: number) => void;
  onToggleStar: (id: number, starred: boolean) => void;
  onDelete: (id: number) => void;
  onRefresh: () => void;
  loading?: boolean;
}

export function EmailList({
  emails,
  selectedEmail,
  onSelectEmail,
  onToggleStar,
  onDelete,
  onRefresh,
  loading,
}: EmailListProps) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const toggleSelection = (id: number) => {
    const newSelection = new Set(selectedIds);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedIds(newSelection);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return format(date, 'h:mm a');
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else if (date.getFullYear() === today.getFullYear()) {
      return format(date, 'MMM d');
    } else {
      return format(date, 'MM/dd/yy');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Toolbar */}
      <div className="border-b p-2 flex items-center gap-2">
        <Checkbox
          checked={selectedIds.size === emails.length && emails.length > 0}
          onCheckedChange={(checked) => {
            if (checked) {
              setSelectedIds(new Set(emails.map(e => e.id)));
            } else {
              setSelectedIds(new Set());
            }
          }}
        />
        <Button variant="ghost" size="sm" onClick={onRefresh} disabled={loading}>
          <RefreshCw className={cn('h-4 w-4', loading && 'animate-spin')} />
        </Button>
        {selectedIds.size > 0 && (
          <>
            <Button variant="ghost" size="sm">
              <Archive className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                selectedIds.forEach(id => onDelete(id));
                setSelectedIds(new Set());
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>

      {/* Email List */}
      <ScrollArea className="flex-1">
        {loading ? (
          <div className="p-8 text-center text-muted-foreground">Loading emails...</div>
        ) : emails.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">No emails in this folder</div>
        ) : (
          <div>
            {emails.map((email) => (
              <div
                key={email.id}
                className={cn(
                  'flex items-center gap-3 p-3 border-b cursor-pointer hover:shadow-sm transition-all',
                  !email.is_read && 'bg-blue-50/50',
                  selectedEmail?.id === email.id && 'bg-blue-100 border-l-4 border-l-blue-600'
                )}
                onClick={() => onSelectEmail(email.id)}
              >
                <Checkbox
                  checked={selectedIds.has(email.id)}
                  onCheckedChange={() => toggleSelection(email.id)}
                  onClick={(e) => e.stopPropagation()}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-0 h-auto hover:bg-transparent"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleStar(email.id, !email.is_starred);
                  }}
                >
                  <Star
                    className={cn(
                      'h-4 w-4',
                      email.is_starred ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
                    )}
                  />
                </Button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn('font-medium truncate', !email.is_read && 'font-bold')}>
                      {email.from_name}
                    </span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(email.received_at)}
                    </span>
                  </div>
                  <div className={cn('text-sm truncate', !email.is_read && 'font-semibold')}>
                    {email.subject}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">{email.preview}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}