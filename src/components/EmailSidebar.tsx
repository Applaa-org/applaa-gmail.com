import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Inbox, Send, FileText, Star, Trash2, AlertCircle, Plus, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmailSidebarProps {
  activeFolder: string;
  onFolderChange: (folder: string) => void;
  onCompose: () => void;
  unreadCount?: number;
}

export function EmailSidebar({ activeFolder, onFolderChange, onCompose, unreadCount = 0 }: EmailSidebarProps) {
  const folders = [
    { id: 'inbox', label: 'Inbox', icon: Inbox, count: unreadCount },
    { id: 'starred', label: 'Starred', icon: Star },
    { id: 'sent', label: 'Sent', icon: Send },
    { id: 'drafts', label: 'Drafts', icon: FileText },
    { id: 'spam', label: 'Spam', icon: AlertCircle },
    { id: 'trash', label: 'Trash', icon: Trash2 },
  ];

  return (
    <div className="w-64 border-r bg-background h-full flex flex-col">
      <div className="p-4">
        <Button onClick={onCompose} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
          <Plus className="mr-2 h-4 w-4" />
          Compose
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1">
          {folders.map((folder) => {
            const Icon = folder.icon;
            return (
              <Button
                key={folder.id}
                variant={activeFolder === folder.id ? 'secondary' : 'ghost'}
                className={cn(
                  'w-full justify-start',
                  activeFolder === folder.id && 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                )}
                onClick={() => onFolderChange(folder.id)}
              >
                <Icon className="mr-2 h-4 w-4" />
                <span className="flex-1 text-left">{folder.label}</span>
                {folder.count !== undefined && folder.count > 0 && (
                  <span className="ml-auto text-xs font-semibold">{folder.count}</span>
                )}
              </Button>
            );
          })}
        </div>

        <Separator className="my-4" />

        <div className="space-y-1">
          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground">
            Labels
          </div>
          <Button variant="ghost" className="w-full justify-start text-sm">
            <Tag className="mr-2 h-4 w-4 text-red-500" />
            Work
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm">
            <Tag className="mr-2 h-4 w-4 text-green-500" />
            Personal
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm">
            <Tag className="mr-2 h-4 w-4 text-blue-500" />
            Important
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}