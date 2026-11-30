'use client';

import Link from 'next/link';
import {BookOpen, Calculator, ChefHat, ChevronDown, DatabaseBackup, Heart, Moon, UserRound} from 'lucide-react';
import {APP_NAME} from '../lib/locale';
import type {Profile} from '../lib/profile';
import {LocaleSwitch, useLocale} from './locale-provider';
import {Avatar} from './profile-panel';
import './handbook-use.css';

export type HandbookView = 'library' | 'dinner' | 'favorites' | 'calculator' | 'profile' | 'backup';

const mainItems = [
  {view: 'library', label: 'Công thức', Icon: BookOpen},
  {view: 'dinner', label: 'Bữa tối', Icon: Moon},
  {view: 'favorites', label: 'Yêu thích', Icon: Heart},
] as const;

const accountItems = [
  {view: 'profile', label: 'Hồ sơ của tôi', Icon: UserRound},
  {view: 'calculator', label: 'Tính nguyên liệu', Icon: Calculator},
  {view: 'backup', label: 'Sao lưu & khôi phục', Icon: DatabaseBackup},
] as const;

export function HandbookSidebar({view, onNavigate}: {
  view: HandbookView;
  onNavigate: (view: HandbookView) => void;
}) {
  const {t} = useLocale();
  return <aside className="sidebar handbook-sidebar">
    <Link className="brand" href="/" aria-label={t('Trang chủ {0}', APP_NAME)} onClick={event => {event.preventDefault(); onNavigate('library');}}>
      <span className="brand-icon"><ChefHat size={27}/></span>
      <span className="brand-name">{APP_NAME}</span>
    </Link>
    <nav aria-label={t('Điều hướng chính')}>
      {mainItems.map(({view: destination, label, Icon}) => <button key={destination} type="button"
        className={view === destination ? 'active' : ''} aria-current={view === destination ? 'page' : undefined}
        onClick={() => onNavigate(destination)}>
        <Icon size={20} aria-hidden="true"/> {t(label)}
      </button>)}
    </nav>
  </aside>;
}

export function HandbookTopbar({view, reading, profile, disabled, onNavigate}: {
  view: HandbookView;
  reading: boolean;
  profile: Profile;
  disabled: boolean;
  onNavigate: (view: HandbookView) => void;
}) {
  const {t} = useLocale();
  const current = [...mainItems, ...accountItems].find(item => item.view === view);
  return <header className="topbar handbook-topbar">
    <span className="handbook-location">{t(reading ? 'Công thức' : current?.label ?? 'Công thức')}</span>
    <div className="topbar-right">
      <LocaleSwitch disabled={disabled}/>
      <details className="account-menu">
        <summary aria-label={t('Tài khoản')}>
          <Avatar profile={profile}/><span>{profile.name}</span><ChevronDown size={16} aria-hidden="true"/>
        </summary>
        <div className="account-menu-items">
          {accountItems.map(({view: destination, label, Icon}) => <button type="button" key={destination}
            onClick={event => {
              event.currentTarget.closest('details')?.removeAttribute('open');
              onNavigate(destination);
            }}>
            <Icon size={18} aria-hidden="true"/> {t(label)}
          </button>)}
          <form action="/api/auth/logout" method="post">
            <button type="submit" disabled={disabled}>{t('Đăng xuất')}</button>
          </form>
        </div>
      </details>
    </div>
  </header>;
}
