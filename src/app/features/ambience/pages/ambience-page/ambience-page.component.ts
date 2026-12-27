import { Component } from '@angular/core';

interface AmbienceSpace {
  id: string;
  name: string;
  capacity: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
}

@Component({
  selector: 'app-ambience-page',
  templateUrl: './ambience-page.component.html',
  styleUrls: ['./ambience-page.component.scss'],
})
export class AmbiencePageComponent {
  activeSpaceIndex = 0;

  spaces: AmbienceSpace[] = [
    {
      id: 'grand-hall',
      name: 'Grand Dining Hall',
      capacity: 'Up to 120 Guests',
      subtitle: 'Vaulted ceilings & golden crystal chandeliers',
      description: 'Step into the heart of Sitara — a luminous, spacious dining hall crafted with warm architectural lighting, polished marble floors, and attentive service for memorable dinners.',
      image: 'assets/sitara/interior/interior.jpg',
      highlights: ['Chandelier Lighting', 'Climate Controlled', 'Full Table Service'],
    },
    {
      id: 'family-booths',
      name: 'Private Family Booths',
      capacity: '4 – 8 Guests per Booth',
      subtitle: 'Intimate comfort for uninterrupted conversations',
      description: 'Plush cushioned high-back booths offering gentle acoustic privacy, ideal for family dinners, anniversaries, and relaxed weekend feasts.',
      image: 'assets/sitara/interior/dining-hall.jpg',
      highlights: ['Acoustic Privacy', 'Cushioned Seating', 'Family Friendly'],
    },
    {
      id: 'evening-lounge',
      name: 'Warm Ambient Lounge',
      capacity: 'Up to 40 Guests',
      subtitle: 'Golden glow & refined evening atmosphere',
      description: 'A softly lit corner designed for unhurried evenings, celebratory starters, and warm hospitality right on Jawaharlal Nehru Road.',
      image: 'assets/sitara/ambience/ambience.jpg',
      highlights: ['Soft Ambient Glow', 'Signature Starters', 'Evening Vibe'],
    },
    {
      id: 'courtyard',
      name: 'Garden Courtyard',
      capacity: 'Up to 35 Guests',
      subtitle: 'Open-air freshness under the Rajahmundry sky',
      description: 'Dine surrounded by greenery and breezy evening air, perfect for casual get-togethers and pleasant nights.',
      image: 'assets/sitara/ambience/outdoor.jpg',
      highlights: ['Open-Air Seating', 'Garden Setting', 'Evening Breeze'],
    },
  ];

  get activeSpace(): AmbienceSpace {
    return this.spaces[this.activeSpaceIndex];
  }
}
