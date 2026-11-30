'use client';
import {useState} from 'react';
import type {Profile} from '../lib/profile';
import {useLocale} from './locale-provider';
import RevealImage from './reveal-image';

export default function Avatar({profile,large=false}:{profile:Profile;large?:boolean}){const {t}=useLocale();const [failed,setFailed]=useState('');return <span className={'avatar '+(large?'avatar-large':'')}>{profile.avatar&&failed!==profile.avatar?<RevealImage width={large ? 100 : 40} height={large ? 100 : 40} unoptimized src={profile.avatar} alt={t("Ảnh đại diện của {0}", profile.name)} onError={()=>setFailed(profile.avatar)}/>:<span aria-label={t("Ảnh đại diện {0}", profile.name)}>{profile.name.trim().split(/\s+/).slice(0,2).map(s=>s.charAt(0)).join('').toLocaleUpperCase()}</span>}</span>;}
