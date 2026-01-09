import { useState, useEffect } from 'react';
import { getEmails, getEmailById, updateEmail, deleteEmail, markAsRead, toggleStar, moveToFolder, type Email } from '../lib/api';

export function useEmails(folder: string = 'inbox') {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);

  useEffect(() => {
    loadEmails();
  }, [folder]);

  async function loadEmails() {
    try {
      setLoading(true);
      setError(null);
      const data = await getEmails(folder);
      setEmails(data.sort((a, b) => new Date(b.received_at).getTime() - new Date(a.received_at).getTime()));
    } catch (err: any) {
      console.error('Failed to load emails:', err);
      setError(err.message || 'Failed to load emails');
    } finally {
      setLoading(false);
    }
  }

  async function selectEmail(id: number) {
    try {
      const email = await getEmailById(id);
      setSelectedEmail(email);
      if (!email.is_read) {
        await markAsRead(id);
        setEmails(emails.map(e => e.id === id ? { ...e, is_read: true } : e));
      }
    } catch (err: any) {
      console.error('Failed to select email:', err);
    }
  }

  async function handleToggleStar(id: number, starred: boolean) {
    try {
      await toggleStar(id, starred);
      setEmails(emails.map(e => e.id === id ? { ...e, is_starred: starred } : e));
      if (selectedEmail?.id === id) {
        setSelectedEmail({ ...selectedEmail, is_starred: starred });
      }
    } catch (err: any) {
      console.error('Failed to toggle star:', err);
    }
  }

  async function handleMoveToFolder(id: number, newFolder: Email['folder']) {
    try {
      await moveToFolder(id, newFolder);
      setEmails(emails.filter(e => e.id !== id));
      if (selectedEmail?.id === id) {
        setSelectedEmail(null);
      }
    } catch (err: any) {
      console.error('Failed to move email:', err);
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteEmail(id);
      setEmails(emails.filter(e => e.id !== id));
      if (selectedEmail?.id === id) {
        setSelectedEmail(null);
      }
    } catch (err: any) {
      console.error('Failed to delete email:', err);
    }
  }

  return {
    emails,
    loading,
    error,
    selectedEmail,
    selectEmail,
    toggleStar: handleToggleStar,
    moveToFolder: handleMoveToFolder,
    deleteEmail: handleDelete,
    refresh: loadEmails,
    clearSelection: () => setSelectedEmail(null),
  };
}