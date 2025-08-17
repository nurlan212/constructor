
import Button from '../Button/Button';
import styles from './modalSide.module.css';

const ModalSide = ({showed, close, children}) => {
  return(
    <div className={styles.modal} style={{display: showed ? "flex" : "none"}}>
      <div className={styles.content}>
        {children}
      </div>
      <footer>
        <Button title="Закрыть" onClick={close} />
      </footer>
    </div>
  )
}

export default ModalSide;