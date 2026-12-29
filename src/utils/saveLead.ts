import type { SavedLead } from '../types'

const STORAGE_KEY = 'detailing-last-lead'

function formatKyivTime(isoDate: string): string {
    return new Intl.DateTimeFormat('uk-UA', {
        timeZone: 'Europe/Kyiv',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(isoDate))
}

export function saveLead(lead: SavedLead): void {
    const storedLead: SavedLead = {
        ...lead,
        createdAt: formatKyivTime(lead.createdAt),
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedLead))
}
