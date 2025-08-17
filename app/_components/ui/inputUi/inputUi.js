import styles from './inputUi.module.css';

const InputUi = ({label, ...props}) => {
  return(
    <div className={styles.inputWrapper}>
      <label htmlFor={props.id}>{label}</label>
      <input className={styles.input} {...props}/>
    </div>
  )
}

export default InputUi;