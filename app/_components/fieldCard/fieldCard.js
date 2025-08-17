import { fields } from '@/app/_const/fields';
import styles from './fieldCard.module.css';
import InputUi from '../ui/inputUi/inputUi';
import SelectUi from '../ui/selectUi/selectUi';
import Button from '../ui/Button/Button';

const FieldCard = ({id, formField, deleteField, openEditPanel, onChangeHandler, onBlurHandler}) => {
  return(
    <div className={styles.fieldCard}>
      <div className={styles.inputField}>
        <CardElement 
          id={id}
          formField={formField}
          onChangeHandler={onChangeHandler}
          onBlurHandler={onBlurHandler}
          label={formField?.label || 'label'}
        />
        <p className={styles.validation} style={{display: formField.error?.hasError ? 'inline' : 'none'}}>*{formField.error?.errorText}</p>
      </div>
      <div className={styles.cardButtons}>
        <Button 
          style={{background: "url(/trash.svg) center center no-repeat", height: "30px", width: "30px"}}
          onClick={(e) => {deleteField(e, id)}}
        />
        <Button 
          style={{background: "url(/pencil.svg) center center no-repeat", height: "30px", width: "30px"}}
          onClick={(e) => {openEditPanel(e, id)}}
        />
      </div>
    </div>
    
  )
}

export default FieldCard;

const CardElement = ({id, formField, label, onChangeHandler, onBlurHandler}) => {
  const {type, value} = formField;
  switch (type) {
    case fields.text.type:
      return <InputUi 
                id={id} 
                type='text' 
                onChange={(e) => {onChangeHandler(e, id)}} 
                value={value || ''} 
                placeholder={'Введите ...'}
                onBlur={() => {onBlurHandler(id)}}
                label={label}
                style={{width: `${formField?.width}px` || "auto"}}
             />; 
    case fields.number.type:
      return <InputUi 
                id={id} 
                type='number'
                onChange={(e) => {onChangeHandler(e, id)}}
                value={value || 0}
                onBlur={() => {onBlurHandler(id)}}
                label={label}
                style={{width: `${formField?.width}px` || "auto"}}
             />;
    case fields.select.type:
      return <SelectUi id={id} label={label} style={{width: `${formField?.width}px` || "auto"}} />
    default:
      return null;
  }
}