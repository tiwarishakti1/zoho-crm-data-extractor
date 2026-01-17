
export function detectModule() {
  const url = location.href;
  if (url.includes('Leads')) return 'leads';
  if (url.includes('Contacts')) return 'contacts';
  if (url.includes('Accounts')) return 'accounts';
  if (url.includes('Deals')) return 'deals';
  if (url.includes('Tasks')) return 'tasks';
  return null;
}
