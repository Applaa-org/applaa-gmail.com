const API_URL = 'https://haix.ai/api';

// CRITICAL: These table names MUST match the CREATE TABLE statements in the database
const EMAILS_TABLE = 'emails_k7m2n9p4';
const LABELS_TABLE = 'labels_k7m2n9p4';
const DRAFTS_TABLE = 'drafts_k7m2n9p4';

export interface Email {
  id: number;
  from_name: string;
  from_email: string;
  to_email: string;
  subject: string;
  body: string;
  preview: string;
  is_read: boolean;
  is_starred: boolean;
  is_important: boolean;
  has_attachment: boolean;
  label_id?: number;
  folder: 'inbox' | 'sent' | 'drafts' | 'spam' | 'trash' | 'starred';
  received_at: string;
  created_at: string;
}

export interface Label {
  id: number;
  name: string;
  color: string;
  created_at: string;
}

export interface Draft {
  id: number;
  to_email: string;
  subject: string;
  body: string;
  created_at: string;
  updated_at: string;
}

// Email operations
export async function getEmails(folder: string = 'inbox'): Promise<Email[]> {
  const response = await fetch(`${API_URL}/${EMAILS_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch emails');
  const data = await response.json();
  
  if (folder === 'starred') {
    return data.filter((email: Email) => email.is_starred);
  }
  return data.filter((email: Email) => email.folder === folder);
}

export async function getEmailById(id: number): Promise<Email> {
  const response = await fetch(`${API_URL}/${EMAILS_TABLE}/${id}`);
  if (!response.ok) throw new Error('Failed to fetch email');
  return response.json();
}

export async function createEmail(email: Partial<Email>): Promise<Email> {
  const response = await fetch(`${API_URL}/${EMAILS_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(email),
  });
  if (!response.ok) throw new Error('Failed to create email');
  return response.json();
}

export async function updateEmail(id: number, updates: Partial<Email>): Promise<Email> {
  const response = await fetch(`${API_URL}/${EMAILS_TABLE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('Failed to update email');
  return response.json();
}

export async function deleteEmail(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${EMAILS_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete email');
}

export async function markAsRead(id: number): Promise<Email> {
  return updateEmail(id, { is_read: true });
}

export async function toggleStar(id: number, starred: boolean): Promise<Email> {
  return updateEmail(id, { is_starred: starred });
}

export async function moveToFolder(id: number, folder: Email['folder']): Promise<Email> {
  return updateEmail(id, { folder });
}

export async function markAsImportant(id: number, important: boolean): Promise<Email> {
  return updateEmail(id, { is_important: important });
}

export async function bulkMarkAsRead(ids: number[]): Promise<void> {
  await Promise.all(ids.map(id => markAsRead(id)));
}

export async function bulkDelete(ids: number[]): Promise<void> {
  await Promise.all(ids.map(id => deleteEmail(id)));
}

export async function bulkMoveToFolder(ids: number[], folder: Email['folder']): Promise<void> {
  await Promise.all(ids.map(id => moveToFolder(id, folder)));
}

// Label operations
export async function getLabels(): Promise<Label[]> {
  const response = await fetch(`${API_URL}/${LABELS_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch labels');
  return response.json();
}

export async function createLabel(label: Partial<Label>): Promise<Label> {
  const response = await fetch(`${API_URL}/${LABELS_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(label),
  });
  if (!response.ok) throw new Error('Failed to create label');
  return response.json();
}

export async function deleteLabel(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${LABELS_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete label');
}

// Draft operations
export async function getDrafts(): Promise<Draft[]> {
  const response = await fetch(`${API_URL}/${DRAFTS_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch drafts');
  return response.json();
}

export async function saveDraft(draft: Partial<Draft>): Promise<Draft> {
  if (draft.id) {
    const response = await fetch(`${API_URL}/${DRAFTS_TABLE}/${draft.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(draft),
    });
    if (!response.ok) throw new Error('Failed to update draft');
    return response.json();
  } else {
    const response = await fetch(`${API_URL}/${DRAFTS_TABLE}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(draft),
    });
    if (!response.ok) throw new Error('Failed to create draft');
    return response.json();
  }
}

export async function deleteDraft(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${DRAFTS_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete draft');
}