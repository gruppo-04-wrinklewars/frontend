import Avatar from '../avatar/Avatar'
import styles from './UserInfo.module.css'


/**
 * Avatar, nickname e data: la parte sinistra di tile e riepiloghi
 * (frame "user" dei componenti Figma resume-*, battle-tile, trade-tile).
 * @param {object} props
 * @param {{ nickname: string, avatar: string }} props.player
 * @param {string} props.date
 */


function UserInfo({ player, date }) {

  return (
    <div className={styles.user}>
      <Avatar src={player.avatar} size={48} />
      <div className={styles.data}>
        <span className={`text-body-bold-uppercase ${styles.nickname}`}>{player.nickname}</span>
        <span className={`text-body-small ${styles.time}`}>{date}</span>
      </div>
    </div>
  )
}

export default UserInfo
