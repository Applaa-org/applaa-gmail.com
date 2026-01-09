import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Inbox, Send, FileText, Star, Trash2, AlertCircle, Plus, Tag, Edit } from 'lucide-react';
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
    <div className="w-64 bg-white h-full flex flex-col border-r border-gray-200">
      <div className="p-3">
        <Button 
          onClick={onCompose} 
          className="w-full bg-[#c2e7ff] hover:bg-[#a8d8f7] text-[#001d35] shadow-md hover:shadow-lg transition-all rounded-2xl h-14 font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-3 shadow-sm">
            <Edit className="h-4 w-4 text-[#001d35]" />
          </div>
          Compose
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="space-y-1">
          {folders.map((folder) => {
            const Icon = folder.icon;
            const isActive = activeFolder === folder.id;
            return (
              <Button
                key={folder.id}
                variant="ghost"
                className={cn(
                  'w-full justify-start h-10 rounded-r-full px-4 hover:bg-gray-100 transition-all',
                  isActive && 'bg-[#d3e3fd] text-[#001d35] hover:bg-[#c2dbf9] font-medium'
                )}
                onClick={() => onFolderChange(folder.id)}
              >
                <Icon className={cn(
                  "mr-4 h-5 w-5",
                  isActive ? "text-[#001d35]" : "text-gray-600"
                )} />
                <span className="flex-1 text-left text-sm">{folder.label}</span>
                {folder.count !== undefined && folder.count > 0 && (
                  <span className={cn(
                    "ml-auto text-xs font-semibold",
                    isActive ? "text-[#001d35]" : "text-gray-600"
                  )}>
                    {folder.count}
                  </span>
                )}
              </Button>
            );
          })}
        </div>

        <Separator className="my-4" />

        <div className="space-y-1">
          <div className="px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Labels
          </div>
          <Button variant="ghost" className="w-full justify-start h-10 rounded-r-full px-4 hover:bg-gray-100 text-sm">
            <Tag className="mr-4 h-4 w-4 text-red-500" />
            Work
          </Button>
          <Button variant="ghost" className="w-full justify-start h-10 rounded-r-full px-4 hover:bg-gray-100 text-sm">
            <Tag className="mr-4 h-4 w-4 text-green-500" />
            Personal
          </Button>
          <Button variant="ghost" className="w-full justify-start h-10 rounded-r-full px-4 hover:bg-gray-100 text-sm">
            <Tag className="mr-4 h-4 w-4 text-blue-500" />
            Important
          </Button>
          <Button variant="ghost" className="w-full justify-start h-10 rounded-r-full px-4 hover:bg-gray-100 text-sm">
            <Plus className="mr-4 h-4 w-4 text-gray-500" />
            Create new label
          </Button>
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-gray-200 text-xs text-gray-500">
        <div className="flex items-center justify-between mb-2">
          <span>Storage used</span>
          <span className="font-medium">2.3 GB of 15 GB</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '15%' }}></div>
        </div>
      </div>
    </div>
  );
}