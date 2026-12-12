import type { Interest } from '../types/content'

/** Personal interests. These are curiosity, not professional experience or completed projects. */
export const INTERESTS: Interest[] = [
  {
    id: 'cosmology',
    title: 'Cosmology & Astrophysics',
    code: 'COS',
    summary: 'An interest in the universe, space, scientific discoveries, and fundamental questions about reality.',
    reflection:
      'I like reading about how the universe began, how stars live and die, and how much we still do not know. It is a reminder that the biggest systems are built from simple rules.',
    color: '#56D9FF',
    orbit: 1,
    angle: 20,
    size: 18,
  },
  {
    id: 'web3',
    title: 'Blockchain & Web3',
    code: 'W3',
    summary: 'Exploring decentralized technologies and blockchain ecosystems.',
    reflection:
      'I follow how decentralized systems handle trust, ownership and records without a single authority. As someone who works with business records every day, that question fascinates me.',
    color: '#956AFF',
    orbit: 2,
    angle: 140,
    size: 15,
  },
  {
    id: 'metaverse',
    title: 'Metaverse',
    code: 'MTV',
    summary: 'An interest in virtual environments, immersive digital experiences, and the future of digital interaction.',
    reflection:
      'I am curious about how people might work, learn and meet in virtual spaces, and what makes a digital environment feel meaningful rather than just impressive.',
    color: '#D65BDB',
    orbit: 3,
    angle: 250,
    size: 16,
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    code: 'AI',
    summary: 'An interest in AI-assisted development, intelligent systems, and emerging technologies.',
    reflection:
      'AI already changed how I work: I use AI-assisted development in my daily Odoo work. Beyond that, I am curious about where intelligent systems are going next.',
    color: '#8DAFFF',
    orbit: 2,
    angle: 320,
    size: 17,
  },
  {
    id: 'philosophy',
    title: 'Science & Philosophy',
    code: 'PHI',
    summary: 'An interest in scientific thinking, complex ideas, and philosophical questions.',
    reflection:
      'I enjoy questions without easy answers: what we can know, how we reason, and why things are the way they are. Good engineering starts with asking good questions.',
    color: '#E8EFF8',
    orbit: 3,
    angle: 70,
    size: 13,
  },
]

export const BEYOND_INTRO = [
  'My job is to make business systems work. My curiosity goes further: to the scale of the universe, to new ways of building trust online, and to the ideas that sit underneath technology itself.',
  'These are things I explore, read about and think about outside of work. They keep me curious, and curiosity is what makes me ask better questions when I sit down to solve a real business problem.',
]
