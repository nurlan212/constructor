import { fields } from '@/app/_const/fields';
import Button from '../ui/Button/Button';
import styles from './panel.module.css';
import ModalSide from '../ui/modalSide/modalSide';

const Panel = ({showed, close, addField}) => {
  return(
    <ModalSide showed={showed} close={close}>
      <div className={styles.fieldButtons}>
        {Object.keys(fields).map(field => {
          return <Button key={field} title={`Добавить ${fields[field].title}`} onClick={(e) => {addField(e, fields[field].type)}} />    
        })}        
      </div>
    </ModalSide>
  )
}

export default Panel;