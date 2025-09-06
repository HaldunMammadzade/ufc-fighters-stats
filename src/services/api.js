// src/services/api.js

const API_BASE = "https://api.octagon-api.com";

async function apiRequest(endpoint) {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Request failed for ${endpoint}:`, error);
    throw error;
  }
}

export async function fetchAllFighters() {
  return apiRequest('/fighters');
}

export async function fetchFighter(id) {
  return apiRequest(`/fighter/${id}`);
}

export async function fetchRankings() {
  return apiRequest('/rankings');
}

export function searchFighters(fighters, searchTerm) {
  if (!searchTerm) return Object.entries(fighters).slice(0, 50);
  
  const term = searchTerm.toLowerCase();
  return Object.entries(fighters)
    .filter(([id, fighter]) => {
      return (
        fighter.name?.toLowerCase().includes(term) ||
        fighter.nickname?.toLowerCase().includes(term) ||
        fighter.category?.toLowerCase().includes(term)
      );
    })
    .slice(0, 50);
}

export function filterByCategory(fighters, category) {
  if (!category || category === 'all') return fighters;
  
  return Object.entries(fighters).filter(([id, fighter]) => 
    fighter.category === category
  );
}

export function filterByStatus(fighters, status) {
  if (!status || status === 'all') return fighters;
  
  return Object.entries(fighters).filter(([id, fighter]) => 
    fighter.status?.toLowerCase().includes(status.toLowerCase())
  );
}