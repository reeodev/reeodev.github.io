import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { repositoryUrl, siteName } from '@/lib/site';

export const resourceUrls = {
  general: '/resources/General_Elements/Design/FreeIll',
  html: '/resources/HTML_UI/animations',
  css: '/resources/CSS_Tools/generative',
  javascript: '/resources/Javascript_Tools/javascript_utili',
  react: '/resources/React_Utils/React/reactCss',
  vue: '/resources/Vue_Utils/vueUI',
};

export const layoutOptions: BaseLayoutProps = {
  nav: {
    url: '/',
    title: (
      <>
        <img src="/img/reelogo.ico" alt="" width={28} height={28} />
        <span>{siteName}</span>
      </>
    ),
  },
  githubUrl: repositoryUrl,
  themeSwitch: { enabled: false },
  links: [
    { text: 'Home', url: '/' },
    {
      type: 'menu',
      text: 'Resources',
      items: [
        { text: 'General', url: resourceUrls.general },
        { text: 'HTML', url: resourceUrls.html },
        { text: 'CSS', url: resourceUrls.css },
        { text: 'Javascript', url: resourceUrls.javascript },
        { text: 'React', url: resourceUrls.react },
        { text: 'Vue', url: resourceUrls.vue },
      ],
    },
  ],
};
