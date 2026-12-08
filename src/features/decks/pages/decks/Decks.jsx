import { useEffect, useRef, useState } from 'react'
import { api } from '../../../../shared/services/api'
import { cardView } from '../../../../shared/services/viewModels'
import { factions } from '../../../../shared/data/factions'
import { rarities } from '../../../../shared/data/rarities'
import HeadingPage from '../../../../shared/components/headingpage/HeadingPage'
import Section from '../../../../shared/components/section/Section'
import Button from '../../../../shared/components/button/Button'
import TextInput from '../../../../shared/components/inputs/textinput/TextInput'
import Searchbar from '../../../../shared/components/inputs/searchbar/Searchbar'
import CardSlot from '../../../../shared/components/cards/cardslot/CardSlot'
import ValidationItem from '../../components/validationitem/ValidationItem'
import ValidationCounter from '../../components/validationcounter/ValidationCounter'
import CheckLine from '../../components/checkline/CheckLine'
import DeckListItem from '../../components/decklistitem/DeckListItem'
import styles from './Decks.module.css'


/** Original UI component connected to live data and actions. */


function Decks() {

  const [openMenu, setOpenMenu] = useState(null)
  const [catalog, setCatalog] = useState([])
  const [owned, setOwned] = useState([])
  const [decks, setDecks] = useState([])
  const [rules, setRules] = useState(null)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState({})
  const [error,setError] = useState('')
  const [message,setMessage] = useState('')
  const [busy,setBusy] = useState(false)
  const lock=useRef(false)
  const getData=()=>Promise.all([api('/cards'),api('/collection'),api('/decks'),api('/rules')])
  const applyData=([cards,collection,saved,gameRules])=>{setCatalog(cards);setOwned(collection);setDecks(saved);setRules(gameRules)}
  useEffect(()=>{let active=true;Promise.all([api('/cards'),api('/collection'),api('/decks'),api('/rules')]).then(([cards,collection,saved,gameRules])=>{if(active){setCatalog(cards);setOwned(collection);setDecks(saved);setRules(gameRules)}}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[])
  const byId = new Map(catalog.map(c=>[c.id,c]))
  const quantities = new Map(owned.map(c=>[c.cardId,c.availableQuantityForDeck]))
  const cardIds = Object.entries(selected).flatMap(([id,n])=>Array.from({length:n},()=>Number(id)))
  const weight = cardIds.reduce((total,id)=>total+(byId.get(id)?.weight || 0),0)
  const size=cardIds.length
  const maxWeight=rules ? rules.baseWeight+rules.weightPerCard*size : 0
  const maxFaction=rules ? Math.floor(size*rules.maxFactionNumerator/rules.maxFactionDenominator) : 0
  const slots=catalog.filter(c=>c.type==='ELDER' && ((c.availableForDeck && quantities.get(c.id)>0)||selected[c.id]>0)).map(c=>({id:c.id,card:cardView(c),count:selected[c.id]||0,max:c.availableForDeck?Math.min(quantities.get(c.id)||0,rules?.copyLimits[c.rarity]||0):0})).filter(s=>(s.card.name+' '+s.card.nickname).toLowerCase().includes(query.toLowerCase())||s.count>0)
  const selectedModels=cardIds.map(id=>byId.get(id))
  const factionCounts=Object.entries(factions).map(([id,f])=>({icon:f.icon,label:f.name,count:selectedModels.filter(c=>c&&cardView(c).faction===id).length}))
  const rarityCounts=Object.entries(rarities).map(([id,r])=>({icon:r.icon,label:r.name,count:selectedModels.filter(c=>c&&cardView(c).rarity===id).length}))
  const copiesValid=Object.entries(selected).every(([id,n])=>{const c=byId.get(Number(id));return c?.availableForDeck && n<=Math.min(quantities.get(Number(id))||0,rules?.copyLimits[c.rarity]||0)})
  const rarityValid=rules && Object.entries(rules.rarityLimits).every(([r,max])=>max==null||selectedModels.filter(c=>c?.rarity===r).length<=max)
  const sizeValid=rules&&size>=rules.minDeckSize&&size<=rules.maxDeckSize
  const check=(title,valid)=>({title,state:valid?'success':'danger'})
  const validation={cards:{value:size+' / '+(rules?.maxDeckSize??'—'),progress:rules?Math.min(100,size/rules.maxDeckSize*100):0,state:sizeValid?'success':'danger'},weight:{value:weight+' / '+(rules?maxWeight:'—'),progress:maxWeight?Math.min(100,weight/maxWeight*100):0,state:rules&&weight<=maxWeight?'success':'danger'},factions:factionCounts,rarities:rarityCounts,checks:[check('Peso entro il limite',rules&&weight<=maxWeight),check('Copie per carta valide',copiesValid),check('Limiti di rarità rispettati',rarityValid),check('Massimo '+maxFaction+' carte per fazione',rules&&factionCounts.every(f=>f.count<=maxFaction)),check('Numero di carte valido',sizeValid)]}
  const change=(slot,delta)=>setSelected(current=>{const previous=current[slot.id]||0;const next=delta<0?Math.max(0,previous-1):Math.max(previous,Math.min(slot.max,previous+1));const copy={...current};if(next)copy[slot.id]=next;else delete copy[slot.id];return copy})
  const reset=()=>{setName('');setSelected({});setEditing(null);setQuery('');setOpenMenu(null);setError('');setMessage('')}
  const editDeck=d=>{setEditing(d.id);setName(d.name);setSelected(d.cardIds.reduce((acc,id)=>({...acc,[id]:(acc[id]||0)+1}),{}));setOpenMenu(null);setQuery('');setError('');setMessage('')}
  const perform=async(action,success)=>{if(lock.current)return;lock.current=true;setBusy(true);setError('');setMessage('');try{await action();applyData(await getData());setMessage(success)}catch(e){setError(e.message)}finally{lock.current=false;setBusy(false)}}
  const save=()=>perform(async()=>{if(!name.trim())throw new Error('Inserisci il nome del mazzo.');if(!rules)throw new Error('Regole non disponibili.');if(!editing&&decks.length>=rules.maxDecks)throw new Error('Numero massimo di mazzi raggiunto.');const body={name:name.trim(),cardIds,mode:'BASE'};const result=await api('/decks/validate','POST',body);if(!result.valid)throw new Error(result.errors.join(' '));const saved=await api(editing?'/decks/'+editing:'/decks',editing?'PUT':'POST',body);setEditing(saved.id);setOpenMenu(null)},'Mazzo salvato.')
  const rename=d=>{const value=window.prompt('Nuovo nome del mazzo',d.name);if(value?.trim())perform(async()=>{await api('/decks/'+d.id,'PATCH',{name:value.trim()});if(editing===d.id)setName(value.trim());setOpenMenu(null)},'Mazzo rinominato.')}
  const remove=d=>{if(window.confirm('Eliminare il mazzo '+d.name+'?'))perform(async()=>{await api('/decks/'+d.id,'DELETE');if(editing===d.id)reset();setOpenMenu(null)},'Mazzo eliminato.')}

  const toggleMenu = (id) => {
    setOpenMenu((current) => current === id ? null : id)
  }

  return (
    <>
      <title>Mazzi · Wrinkle Wars</title>

      <HeadingPage title='Crea il tuo mazzo' />
      <meta name='robots' content='noindex, nofollow' />

      {error && <p role='alert' className='text-body-big'>{error}</p>}
      {message && <p role='status' className='text-body-big'>{message}</p>}
      <div className={styles.content}>

        <Section className={styles.editor}>
          <h2 className='visually-hidden'>Editor del mazzo</h2>
          <div className={styles.settings}>
            <label htmlFor='deck-name' className={`text-body-semi-bold ${styles.label}`}>Nome mazzo</label>
            <TextInput id='deck-name' name='deckName' value={name} onChange={e=>setName(e.target.value)} placeholder='Nonni in Azione' className={styles.name} />
            <Searchbar value={query} onChange={e=>setQuery(e.target.value)} placeholder='Cerca carta ...' className={styles.search} />
          </div>
          <ul className={styles.cards}>
            {slots.map((slot) => (
              <li key={slot.id}>
                <CardSlot
                  card={slot.card}
                  value={`${slot.count}/${slot.max}`}
                  selected={slot.count > 0}
                  handlePlus={()=>change(slot,1)}
                  handleMinus={()=>change(slot,-1)}
                  className={styles.slot}
                />
              </li>
            ))}
          </ul>
        </Section>

        <Section title='Validazione' icon='checkbox-attiva' className={styles.validation}>
          <ValidationItem
            icon='mazzi'
            label='Numero carte'
            value={validation.cards.value}
            progress={validation.cards.progress}
            state={validation.cards.state}
          />
          <ValidationItem
            icon='bilancia'
            label='Peso del mazzo'
            value={validation.weight.value}
            progress={validation.weight.progress}
            state={validation.weight.state}
          />
          <div className={styles.group}>
            <h3 className={`text-h5 ${styles.title}`}>Fazioni (carte)</h3>
            <ul className={styles.counters}>
              {validation.factions.map((item) => (
                <ValidationCounter key={item.icon} icon={item.icon} label={item.label} count={item.count} />
              ))}
            </ul>
          </div>
          <div className={styles.group}>
            <h3 className={`text-h5 ${styles.title}`}>Rarità (carte)</h3>
            <ul className={styles.counters}>
              {validation.rarities.map((item) => (
                <ValidationCounter key={item.icon} icon={item.icon} label={item.label} count={item.count} />
              ))}
            </ul>
          </div>
          <ul className={styles.checks}>
            {validation.checks.map((check) => (
              <CheckLine key={check.title} title={check.title} state={check.state} />
            ))}
          </ul>
          <Button disabled={busy||!rules} handleClick={save} title='Salva mazzo' size='medium' className={styles.button} />
        </Section>

        <Section title='I tuoi mazzi' icon='mazzi' className={styles.list}>
          <Button disabled={busy} handleClick={reset} title='+ Nuovo mazzo' size='medium' className={styles.button} />
          <ul className={styles.decks}>
            {decks.map((deck) => (
              <DeckListItem
                key={deck.id}
                deck={{...deck,cards:deck.cardIds.length,weight:deck.cardIds.reduce((total,id)=>total+(byId.get(id)?.weight||0),0)}}
                active={editing === deck.id}
                handleEdit={()=>editDeck(deck)}
                handleRename={()=>rename(deck)}
                handleDelete={()=>remove(deck)}
                isMenuOpen={openMenu === deck.id}
                handleMenu={() => toggleMenu(deck.id)}
              />
            ))}
          </ul>
        </Section>

      </div>
    </>
  )
}

export default Decks
