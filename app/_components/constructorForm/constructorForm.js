'use client'

import { useEffect, useState } from 'react';
import Panel from '../panel/panel';
import Button from '../ui/Button/Button';
import styles from './constructorForm.module.css';
import {nanoid} from 'nanoid';
import FieldCard from '../fieldCard/fieldCard';
import { fields } from '@/app/_const/fields';
import EditField from '../editField/editField';

const ConstructorForm = () => {
  const [showedPanel, setShowedPanel] = useState(false);
  const [showedEditPanel, setShowedEditPanel] = useState(false);
  const [formFields, setFormFields] = useState({});
  const [selectedFieldId, setSelectedFieldId] = useState('');

  const getErrorData = (fieldType) => {
    switch(fieldType) {
      case fields.text.type:
        return {hasError: false, condition: 10, errorText: 'Вы превысили допустимую длину!'};
      case fields.number.type:
        return {hasError: false, condition: 1000, errorText: 'Вы вне диапазона! Введите число меньше 1000 включительно.'};
      default:
        return {};        
    }
  }
  

  const togglePanel = (e) => {
    e.preventDefault();
    setShowedPanel(prev => !prev);
  }

  const toggleEditPanel = (e) => {
    e.preventDefault();
    setShowedEditPanel(prev => !prev);
  }

  const addField = (e, fieldType) => {
    e.preventDefault();
    setFormFields(prev => {
      return {...prev, [nanoid()]: {type: fieldType, error: getErrorData(fieldType)}}
    })
  }

  const deleteField = (e, id) => {    
    e.preventDefault();
    setFormFields(prev => {
      const newPrev = Object.fromEntries(Object.entries(formFields).filter(([key]) => key !== id));
      return newPrev;
    });
  }

  const changeInput = (e, id) => {
    setFormFields(prev => {
      return {...prev, [id]: {...prev[id], value: e.target.value}}
    })
  }

  const changeField = (e, id, key) => {
    setFormFields(prev => {
      return {...prev, [id]: {...prev[id], [key]: e.target.value}}
    })
  }

  const onBlurHandler = (id) => {
    const {type, value, error} = formFields[id];
    const condition = error.condition;

    const hasError = fields[type].checkError(condition, value);
    setFormFields(prev => {
      return {...prev, [id]: {...prev[id], error: {...prev[id].error, hasError: hasError}}}
    })
  }

  const openEditPanel = (e, id) => {
    toggleEditPanel(e);
    setSelectedFieldId(id);
  }

  return(
    <form className={styles.ConstructorForm}>
      <header>
        <Button title="Добавить поле" onClick={togglePanel} />       
      </header>
      
      <div className={styles.fields}>
        {Object.keys(formFields).map(field => {
          return <FieldCard 
                    key={field} 
                    formField={formFields[field]} 
                    id={field} 
                    deleteField={deleteField}
                    onChangeHandler={changeInput}
                    onBlurHandler={onBlurHandler}
                    openEditPanel={openEditPanel}
                 />
        })}
      </div>
      <Panel showed={showedPanel} close={togglePanel}  addField={addField} />
      <EditField 
        showed={showedEditPanel} 
        close={toggleEditPanel} 
        formField={formFields[selectedFieldId]} 
        onChangeHandler={changeField} 
        id={selectedFieldId} />
    </form>
  )
}

export default ConstructorForm;