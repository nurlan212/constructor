import styles from './selectUi.module.css';

const SelectUi = ({label, ...props}) => {
  return(
    <div className={styles.selectWrapper}>
      <label htmlFor={props.id}>{label}</label>
      <select className={styles.select} {...props} />
    </div>
    
  )
}

export default SelectUi;