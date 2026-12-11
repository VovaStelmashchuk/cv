import type { IconifyIcon } from '@iconify/react';
import github from '@iconify-icons/mdi/github';
import linkedin from '@iconify-icons/mdi/linkedin';
import youtube from '@iconify-icons/mdi/youtube';
import medium from '@iconify-icons/mdi/medium';
import stackOverflow from '@iconify-icons/mdi/stack-overflow';
import fileDocument from '@iconify-icons/mdi/file-document-outline';
import cpu from '@iconify-icons/mdi/cpu-64-bit';
import cocktail from '@iconify-icons/mdi/glass-cocktail';
import podcast from '@iconify-icons/mdi/podcast';
import shape from '@iconify-icons/mdi/shape-outline';
import microphone from '@iconify-icons/mdi/microphone-outline';

export interface LinkItem {
  tag: string;
  name: string;
  url: string;
  icon: IconifyIcon;
  label?: string;
}

export const profile = {
  name: 'Volodymyr Stelmashchuk',
  title: 'Deputy Team Lead & Senior Android Engineer',
  location: 'Ukraine',
  avatar: '/avatar.png',
  bio:
    "Software engineer specializing in Android development, open-source contributor and builder of digital products. " +
    'I design scalable architectures and advocate for writing code that solves real product problems instead of playing with technology for its own sake.',
};

export const socialLinks: LinkItem[] = [
  { tag: 'social_github', name: 'GitHub', url: 'https://github.com/VovaStelmashchuk', icon: github, label: '@VovaStelmashchuk' },
  { tag: 'social_linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/in/volodymyr-stelmashchuk-2631b9118/', icon: linkedin, label: 'Volodymyr Stelmashchuk' },
  { tag: 'social_youtube', name: 'YouTube', url: 'https://www.youtube.com/@smallstells', icon: youtube, label: '@smallstells' },
  { tag: 'social_medium', name: 'Medium', url: 'https://medium.com/@vovochkastelmashchuk', icon: medium, label: '@vovochkastelmashchuk' },
  { tag: 'social_dou', name: 'DOU', url: 'https://dou.ua/users/vovastelmashchuk/', icon: fileDocument, label: 'Articles' },
  { tag: 'social_stackoverflow', name: 'Stack Overflow', url: 'https://stackoverflow.com/users/7341528/vova-stelmashchuk', icon: stackOverflow, label: 'vova-stelmashchuk' },
];

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
}

export const experience: Job[] = [
  {
    company: 'appflame',
    role: 'Deputy Team Lead & Senior Android Engineer',
    period: 'Aug 2023 — Present',
    description:
      'Leading Android development for the Hily app (41M+ users). Focused on performant architecture and delivering top-tier UI.',
  },
  {
    company: 'Parimatch Tech',
    role: 'Native Engineering Manager / Team Lead',
    period: 'Jul 2019 — Feb 2023',
    description:
      'Led the Sports Native and Sports Android teams, driving technical strategy and mobile engineering excellence.',
  },
  {
    company: 'MobiDev',
    role: 'Android Developer',
    period: 'Jan 2017 — Jun 2019',
    description: 'Developed and maintained Android applications across a range of business domains.',
  },
];

export const skills = [
  'Kotlin',
  'Android',
  'Jetpack Compose',
  'Kotlin Multiplatform',
  'Architecture',
  'CI/CD · GitHub Actions',
  'Detekt',
  'TypeScript',
  'Vue / Nuxt',
  'Go',
  'Docker Swarm',
  'Team leadership',
];

export interface Project {
  tag: string;
  name: string;
  description: string;
  url: string;
  icon: IconifyIcon;
}

export const projects: Project[] = [
  {
    tag: 'project_nest2d',
    name: 'Nest2d',
    description: 'Online nesting service for plotters, laser & plasma cutters and other CNC machines. 80+ ★ on GitHub.',
    url: 'https://nest2d.stelmashchuk.dev/',
    icon: shape,
  },
  {
    tag: 'project_prismo',
    name: 'Prismo',
    description: 'Open-source smart access system for hackerspaces and makerspaces.',
    url: 'https://github.com/nu31hackerspace/prismo',
    icon: cpu,
  },
  {
    tag: 'project_mixdrinks',
    name: 'MixDrinks',
    description: 'Open-source Ukrainian cocktail library with a public API.',
    url: 'https://mixdrinks.org/',
    icon: cocktail,
  },
  {
    tag: 'project_selfpod',
    name: 'Selfpod',
    description: 'Self-hosted tool that publishes podcasts to YouTube automatically.',
    url: 'https://github.com/VovaStelmashchuk/selfpod',
    icon: podcast,
  },
];

export const media: Project[] = [
  {
    tag: 'youtube_channel',
    name: 'Вова Стельмащук',
    description: 'My YouTube channel: engineering, open source, maker projects and streams.',
    url: 'https://www.youtube.com/@smallstells',
    icon: youtube,
  },
  {
    tag: 'youtube_hard_and_soft',
    name: 'Hard and Soft Podcast',
    description: 'Co-host of a podcast about software engineering and soft skills.',
    url: 'https://www.youtube.com/@hard_and_soft_podcast/videos',
    icon: microphone,
  },
];

export const contributions = [
  { tag: 'oss_detekt', name: 'Detekt', url: 'https://github.com/detekt/detekt' },
  { tag: 'oss_growthbook', name: 'GrowthBook Kotlin SDK', url: 'https://github.com/growthbook/growthbook-kotlin' },
  { tag: 'oss_adb_idea', name: 'ADB Idea', url: 'https://github.com/pbreault/adb-idea' },
  { tag: 'oss_idea_openscad', name: 'IDEA OpenSCAD', url: 'https://github.com/ldenisey/idea-openscad' },
  { tag: 'oss_unjs_c12', name: 'unjs/c12', url: 'https://github.com/unjs/c12' },
];

export interface Article {
  tag: string;
  title: string;
  url: string;
  source: 'DOU' | 'Medium';
}

export const articles: Article[] = [
  {
    tag: 'article_dou_product_code',
    title: 'Як програмістам перестати гратися в технології за гроші бізнесу й почати писати код, що працює на продукт',
    url: 'https://dou.ua/forums/topic/58417/',
    source: 'DOU',
  },
  {
    tag: 'article_dou_detekt',
    title: 'Зупини баги до ready for test: як забезпечити якість коду на Kotlin із detekt',
    url: 'https://dou.ua/forums/topic/54451/',
    source: 'DOU',
  },
  {
    tag: 'article_dou_kmp',
    title: 'Мій досвід створення застосунку на KMP, або Як робити CI/CD для кросплатформи',
    url: 'https://dou.ua/forums/topic/53843/',
    source: 'DOU',
  },
  {
    tag: 'article_medium_cmp_cicd',
    title: 'Implementing CI/CD for JetBrains Compose Multiplatform Android and iOS apps using GitHub Actions',
    url: 'https://medium.com/mobile-app-development-publication/implementing-ci-cd-for-jetbrains-compose-multiplatform-android-and-ios-apps-using-github-actions-830fe7b98c89',
    source: 'Medium',
  },
  {
    tag: 'article_dou_interview',
    title: 'Рецепт адекватної співбесіди, або Викиньте у смітник свої запитання',
    url: 'https://dou.ua/forums/topic/36261/',
    source: 'DOU',
  },
  {
    tag: 'article_medium_cicd_lazy',
    title: 'CI and CD for lazy people',
    url: 'https://medium.com/@vovochkastelmashchuk/ci-and-cd-for-people-2905d1b5a5f3',
    source: 'Medium',
  },
];
