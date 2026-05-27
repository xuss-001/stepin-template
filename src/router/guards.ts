import { NavigationGuard, NavigationHookAfter } from 'vue-router';
import { useAccountStore } from '@/store';
import { useAuthStore } from '@/plugins';
import NProgress from 'nprogress';
import { clearPage } from 'stepin/es/tabs-view';
import 'nprogress/nprogress.css';

NProgress.configure({ showSpinner: false });

interface NaviGuard {
  before?: NavigationGuard;
  after?: NavigationHookAfter;
}

const loginGuard: NavigationGuard = function (to) {
  const account = useAccountStore();
  if (!account.logged && !/^\/(login|home)?$/.test(to.fullPath)) {
    return '/login';
  }
};

const ProgressGuard: NaviGuard = {
  before() {
    NProgress.start();
  },
  after() {
    NProgress.done();
  },
};

const ForbiddenGuard: NaviGuard = {
  before(to) {
    const { hasAuthority } = useAuthStore();
    if (to.meta?.permission && !hasAuthority(to.meta?.permission)) {
      return {
        path: '/403',
        query: { permission: to.meta.permission as string, path: to.fullPath },
      };
    } else if (to.name === '403' && (to.query.permission || to.query.path)) {
      clearPage(to.query.path as string);
    }
  },
};

const NotFoundGuard: NaviGuard = {
  before() {},
};

const tabsViewScroll: Record<string, number> = {};
const layoutScroll: Record<string, number> = {};
const ScrollGuard: NaviGuard = {
  before(to, from) {
    const tabsView = document.body.querySelector('.stepin-tabs-view-content');
    if (tabsView) {
      tabsViewScroll[from.fullPath] = tabsView.scrollTop;
    }
    const layout = document.body.querySelector('.stepin-layout-content');
    if (layout) {
      layoutScroll[from.fullPath] = layout.scrollTop;
    }
  },
  after(to) {
    Promise.resolve().then(() => {
      const tabsView = document.body.querySelector('.stepin-tabs-view-content');
      if (tabsView) {
        tabsView.scrollTop = tabsViewScroll[to.fullPath] ?? 0;
      }
      const layout = document.body.querySelector('.stepin-layout-content');
      if (layout) {
        layout.scrollTop = layoutScroll[to.fullPath] ?? 0;
      }
    });
  },
};

export default {
  before: [ScrollGuard.before, ProgressGuard.before, ForbiddenGuard.before, loginGuard, NotFoundGuard.before],
  after: [ProgressGuard.after, ScrollGuard.after],
};
