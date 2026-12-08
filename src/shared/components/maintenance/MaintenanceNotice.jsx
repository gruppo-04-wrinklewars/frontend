import { useEffect,useState } from 'react'
import { api } from '../../services/api'
import Tile from '../tile/Tile'
export default function MaintenanceNotice(){
  const [notice,setNotice]=useState(null)
  useEffect(()=>{let active=true;const load=()=>api('/public/maintenance').then(data=>{if(active)setNotice(data)}).catch(()=>{});load();const timer=setInterval(load,30000);return()=>{active=false;clearInterval(timer)}},[])
  if(!notice?.active&&!notice?.scheduled)return null
  return <Tile tone={notice.active?'danger':'neutral'}><p role='status' className='text-body-big'>{notice.active?'Manutenzione in corso':'Manutenzione programmata'}{notice.message?' — '+notice.message:''}{notice.endsAt?' — Termine previsto: '+new Date(notice.endsAt).toLocaleString('it-IT',{timeZone:'Europe/Rome'}):''}</p></Tile>
}
