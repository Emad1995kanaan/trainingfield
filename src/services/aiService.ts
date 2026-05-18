import { Student, Company } from '../contexts/DataContext';

export interface Recommendation {
  recommendedCompanyId: string;
  reason: string;
}

export async function getCompanyRecommendation(student: Student, companies: Company[]): Promise<Recommendation> {
  try {
    const response = await fetch('/api/recommend-company', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ student, companies }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch recommendation');
    }

    return await response.json();
  } catch (error) {
    console.error('Recommendation API error:', error);
    throw error;
  }
}
