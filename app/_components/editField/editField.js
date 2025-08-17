import { fields } from '@/app/_const/fields';
import InputUi from '../ui/inputUi/inputUi';
import ModalSide from '../ui/modalSide/modalSide';
import styles from './editField.module.css';

const EditField = ({showed, close, formField, onChangeHandler, id}) => {
  return(
    <ModalSide showed={showed} close={close}>
      <div className={styles.wrapper}>
        <InputUi 
          label={'Наименование поля'} 
          type={fields.text.type} 
          value={formField?.label || ''} 
          placeholder={'Введите название'}
          onChange={(e) => {onChangeHandler(e, id, "label")}} 
        />
        <InputUi 
          label={'Ширина'} 
          type={fields.number.type} 
          value={formField?.width ?? 100} 
          onChange={(e) => {onChangeHandler(e, id, "width")}}
        />
      </div>
    </ModalSide>
  )
}

export default EditField;