import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('sr-RS', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleString('sr-RS', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getProjectTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    residential: 'Stambeni',
    commercial: 'Poslovni',
    infrastructure: 'Infrastrukturni',
    public: 'Javni',
    industrial: 'Industrijski'
  };
  return labels[type] || type;
}

export function getProjectStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    planned: 'Planiran',
    'in-progress': 'U toku',
    completed: 'Završen',
    'on-hold': 'Na čekanju',
    cancelled: 'Otkazan'
  };
  return labels[status] || status;
}

export function getIssueTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    waste: 'Nepropisno odloženo smeće',
    'road-damage': 'Oštećenje puta',
    infrastructure: 'Oštećena infrastruktura',
    safety: 'Sigurnosni problem',
    environment: 'Ekološki problem',
    other: 'Ostalo'
  };
  return labels[type] || type;
}

export function getIssueStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    reported: 'Prijavljen',
    verified: 'Verifikovan',
    'in-progress': 'U rešavanju',
    resolved: 'Rešen',
    closed: 'Zatvoren'
  };
  return labels[status] || status;
}

export function getPriorityLabel(priority: string): string {
  const labels: Record<string, string> = {
    low: 'Nizak',
    medium: 'Srednji',
    high: 'Visok',
    urgent: 'Hitno'
  };
  return labels[priority] || priority;
}

export function getStatusColor(status: string, type: 'project' | 'issue'): string {
  if (type === 'project') {
    const colors: Record<string, string> = {
      planned: 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      'on-hold': 'bg-gray-100 text-gray-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  } else {
    const colors: Record<string, string> = {
      reported: 'bg-blue-100 text-blue-800',
      verified: 'bg-purple-100 text-purple-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      resolved: 'bg-green-100 text-green-800',
      closed: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  }
}

export function getPriorityColor(priority: string): string {
  const colors: Record<string, string> = {
    low: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
}
