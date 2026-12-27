import { Component } from '@angular/core';
import { SITARA_CONFIG } from '../../../../core/config/sitara.config';

@Component({
  selector: 'app-story-page',
  templateUrl: './story-page.component.html',
  styleUrls: ['./story-page.component.scss'],
})
export class StoryPageComponent {
  config = SITARA_CONFIG;

  pillars = [
    {
      icon: '🏺',
      title: 'Slow-Cooked Dum Artistry',
      desc: 'Clay-pot sealed biryanis steeped for hours with pure saffron, aged basmati, and whole royal spices.',
    },
    {
      icon: '🌿',
      title: 'Stone-Ground Fresh Masalas',
      desc: 'Daily in-house spice blending with zero preservatives or artificial additives for unmistakable depth.',
    },
    {
      icon: '👑',
      title: 'Royal Courteous Hospitality',
      desc: 'Warm, attentive dining service crafted so every family gathering and milestone feels truly treasured.',
    },
  ];

  milestones = [
    { year: '2005', title: 'The First Flame', desc: 'Sitara opened its doors on Jawaharlal Nehru Road with a vision to bring royal multi-cuisine dining to Rajahmundry.' },
    { year: '2012', title: 'The Grand Dining Hall', desc: 'Expanded into our signature vaulted dining hall with custom chandeliers and cushioned private family booths.' },
    { year: '2019', title: '4,450+ Cherished Patrons', desc: 'Became one of the highest-rated family restaurants in the Godavari region with a 4.8★ Google rating.' },
    { year: 'Today', title: 'A Living Culinary Legacy', desc: 'Serving timeless Mughlai, Andhra, Tandoori, Indo-Chinese, and Continental classics every afternoon and evening.' },
  ];
}
